import { type FormEvent, useEffect, useRef, useState } from 'react';
import { trackInquirySent } from '../lib/analytics';
import { EMAIL, PHONE, TEL } from '../data/contact';
import { CONTACT_TOPICS, resolveContactTopic } from '../lib/contactTopic';

type Field = 'name' | 'contact' | 'message';
type Status = 'idle' | 'sending' | 'sent' | 'failed';

const fieldIds: Record<Field, string> = { name: 'contact-name', contact: 'contact-info', message: 'contact-message' };

/** An email address, or enough digits for a local or an international number. */
function canReach(text: string) {
  return /\S+@\S+\.\S+/.test(text) || text.replace(/\D/g, '').length >= 7;
}

/**
 * The fields keep their own values, so anything typed before the script arrives survives it.
 * `public/__forms.html` registers this form with Netlify.
 */
export default function InquiryForm({ headingLevel: Heading = 'h3', askTopic = false }: { headingLevel?: 'h2' | 'h3'; askTopic?: boolean }) {
  const [status, setStatus] = useState<Status>('idle');
  const [missing, setMissing] = useState<Field[]>([]);
  const [badContact, setBadContact] = useState(false);
  // Until the script is here, the browser checks the fields itself.
  const [ready, setReady] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const read = (field: Field) => (document.getElementById(fieldIds[field]) as HTMLInputElement | null)?.value.trim() ?? '';

  useEffect(() => {
    setReady(true);
    const topic = formRef.current?.elements.namedItem('topic') as HTMLSelectElement | HTMLInputElement | null;
    const linked = resolveContactTopic(new URLSearchParams(window.location.search).get('topic'));
    if (topic && !topic.value && linked) topic.value = linked;

    // Contact links load a fresh /contact/ page, which would erase a note someone has started.
    // Once there's a draft, go to it instead.
    function keepDraft(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (!link || link.target === '_blank' || link.origin !== window.location.origin || link.pathname.replace(/\/$/, '') !== '/contact') return;
      const fields = Object.keys(fieldIds) as Field[];
      if (!fields.some(read)) return;
      const next = document.getElementById(fieldIds[fields.find((field) => !read(field)) ?? 'message']);
      if (!next) return;
      event.preventDefault();
      next.focus();
      next.scrollIntoView({ block: 'center' });
    }
    document.addEventListener('click', keepDraft);
    return () => document.removeEventListener('click', keepDraft);
  }, []);

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const empty = (Object.keys(fieldIds) as Field[]).filter((field) => !read(field));
    const unreachable = !empty.includes('contact') && !canReach(read('contact'));
    setMissing(empty);
    setBadContact(unreachable);
    if (empty.length || unreachable) {
      document.getElementById(fieldIds[empty[0] ?? 'contact'])?.focus();
      return;
    }

    setStatus('sending');
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.append(key, String(value)));
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!response.ok) throw new Error(`Submission failed with status ${response.status}`);
      trackInquirySent(resolveContactTopic(body.get('topic')));
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  if (status === 'sent') {
    return (
      <div className="iq-done" ref={doneRef} tabIndex={-1} role="status">
        <Heading>Note received.</Heading>
        <p>Thanks for reaching out. We reply within 2 Guam business days.</p>
        <button type="button" className="lk" onClick={() => setStatus('idle')}>Send another note</button>
      </div>
    );
  }

  const invalid = (field: Field) => ({
    'aria-invalid': missing.includes(field) || undefined,
    'aria-describedby': missing.includes(field) ? 'contact-form-error' : undefined,
  });

  return (
    <form ref={formRef} className="iq" name="business-inquiry" aria-label="Send a project note" method="POST" noValidate={ready} onSubmit={submit}>
      <input type="hidden" name="form-name" value="business-inquiry" />
      <p hidden><label>Do not fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <div className="iq-field">
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" name="name" autoComplete="name" required {...invalid('name')} />
      </div>
      <div className="iq-field">
        <label htmlFor="contact-info">Email or phone</label>
        <input
          id="contact-info" name="contact" autoComplete="email" required {...invalid('contact')}
          {...(badContact && { 'aria-invalid': true, 'aria-describedby': 'contact-info-error' })}
          onBlur={() => setBadContact(Boolean(read('contact')) && !canReach(read('contact')))}
          onChange={() => { if (badContact && canReach(read('contact'))) setBadContact(false); }}
        />
        {badContact && <p className="iq-error" id="contact-info-error" role="alert">We can’t reply to that. Please check the email or phone number.</p>}
      </div>
      <div className="iq-field iq-wide">
        <label htmlFor="contact-message">What would you like to improve?</label>
        <textarea id="contact-message" name="message" rows={3} required aria-describedby="contact-message-hint" {...(missing.includes('message') && invalid('message'))} />
        <p className="iq-hint" id="contact-message-hint">A sentence or two is plenty. Please leave out account or customer data.</p>
      </div>
      {askTopic ? (
        <div className="iq-field iq-wide">
          <label htmlFor="contact-topic">Topic <span>(optional)</span></label>
          <select id="contact-topic" name="topic" defaultValue="">
            <option value="">Pick one if it helps</option>
            {CONTACT_TOPICS.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </div>
      ) : <input type="hidden" name="topic" />}
      {missing.length > 0 && (
        <p className="iq-error iq-wide" id="contact-form-error" role="alert">
          Please fill in your name, how to reach you, and a short note about what you want to improve.
        </p>
      )}
      {status === 'failed' && (
        <p className="iq-error iq-wide" role="alert">
          We could not send your note right now. Please try again, or email <a href={`mailto:${EMAIL}?subject=Business%20conversation`}>{EMAIL}</a> or call <a href={TEL}>{PHONE}</a>.
        </p>
      )}
      <button type="submit" className="iq-send iq-wide" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending note…' : 'Send note'}
      </button>
    </form>
  );
}
