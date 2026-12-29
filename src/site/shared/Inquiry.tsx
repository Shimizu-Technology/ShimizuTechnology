import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { trackInquirySent } from '../../lib/analytics';
import { CONTACT_TOPICS, resolveContactTopic, topicNames, type ContactTopicSlug } from '../../lib/contactTopic';
import { EMAIL, PHONE, TEL } from './facts';

/** Could be an email address, or has enough digits for a Guam phone number, with or without an extension. */
const canReach = (contact: string) => {
  const number = contact.replace(/[\s,]*(?:extension|ext\.?|x\.?)\s*\d{1,6}$/i, '');
  return /^\S+@\S+\.\S{2,}$/.test(contact) || (/^[\d\s()+.-]+$/.test(number) && number.replace(/\D/g, '').length >= 7);
};

type Field = HTMLInputElement | HTMLTextAreaElement;
type Status = 'idle' | 'missing' | 'sending' | 'sent' | 'failed';
/** With no answer by now, the note can be changed again. It may still have arrived, so we don't say it failed. */
const patience = 30_000;
const missing: Record<string, string> = { name: 'Please add your name.', contact: 'Please add an email or phone number.', message: 'Please tell us a little about it.' };

interface InquiryProps {
  topic?: ContactTopicSlug;
  /** Leaves the topic out of view. */
  short?: boolean;
  /** A first line for the note, when the page knows what it’s likely about. */
  start?: string;
  /** What helps us answer, by the note. */
  hint?: string;
}

/**
 * The site's one inquiry form. `public/__forms.html` registers it with Netlify, under the same names.
 * The fields keep their own values, so anything typed before the script arrives survives it.
 */
export default function Inquiry({ topic, short = false, start, hint = 'A sentence or two is plenty.' }: InquiryProps) {
  const id = useId();
  const box = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [wrong, setWrong] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');
  // Its message keeps its room while another try is on the way, so the page stays put.
  const [failed, setFailed] = useState<'no' | 'unsure' | false>(false);
  // An earlier try of this note got no answer, so it may have arrived whatever a later try says.
  const [unsure, setUnsure] = useState(false);
  // Until the script is here, the browser checks the fields itself.
  const [ready, setReady] = useState(false);
  const preset = resolveContactTopic(topic);

  useEffect(() => {
    setReady(true);
    const linked = resolveContactTopic(new URLSearchParams(window.location.search).get('topic'));
    const field = box.current?.elements.namedItem('topic') as HTMLSelectElement | HTMLInputElement | null;
    if (field && linked && (short || !field.value)) field.value = linked;
    // Not a defaultValue: React would put that back over a note typed before the script arrived.
    const note = box.current?.elements.namedItem('message') as HTMLTextAreaElement | null;
    if (start && note && !note.value) note.value = start;
  }, [short, start]);
  useEffect(() => { if (status === 'sent') done.current?.focus(); }, [status]);

  const problem = ({ name, value }: Field) => {
    const text = value.trim();
    if (!text) return missing[name];
    return name === 'contact' && !canReach(text) ? 'Check this email or phone number.' : '';
  };
  const mark = (field: Field) => setWrong((now) => ({ ...now, [field.name]: problem(field) }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const fields = [...form.querySelectorAll<Field>('[data-field]')];
    fields.forEach(mark);
    const first = fields.find(problem);
    if (first) { setFailed(false); setStatus('missing'); first.focus(); return; }

    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.append(key, String(value)));
    setStatus('sending');
    const stop = new AbortController();
    const wait = window.setTimeout(() => stop.abort(), patience);
    const offline = !navigator.onLine;
    const answer = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString(), signal: stop.signal }).catch(() => null);
    window.clearTimeout(wait);
    if (answer?.ok) {
      form.reset();
      setUnsure(false);
      setStatus('sent');
      trackInquirySent(resolveContactTopic(body.get('topic')));
      return;
    }
    // Only an answer that says no, or no connection to begin with, means it didn't send.
    const unknown = unsure || (!answer && !offline);
    setUnsure(unknown);
    setFailed(unknown ? 'unsure' : 'no');
    setStatus('failed');
  }
  const sending = status === 'sending';
  /** Leaving a filled box checks it, and typing clears a warning once it's fixed. An empty box is only marked on send. */
  const watch = (name: string) => ({
    readOnly: sending,
    'aria-invalid': !!wrong[name] || undefined,
    'aria-describedby': [wrong[name] && `${id}${name}`, name === 'message' && `${id}h`].filter(Boolean).join(' ') || undefined,
    onBlur: ({ target }: { target: Field }) => { if (target.value.trim()) mark(target); },
    onChange: ({ target }: { target: Field }) => {
      if (wrong[name] && !problem(target)) mark(target);
      // Emptying the note starts a new one.
      if (name === 'message' && !target.value.trim()) setUnsure(false);
    },
  });
  /** Its line is always there, so a warning never moves the page. */
  const warning = (name: string) => <small id={`${id}${name}`} className="iq-bad">{wrong[name]}</small>;

  // The thank-you lies over the form's own space, so the page keeps its height.
  return (
    <div className="iq-box">
      <form ref={box} className="iq" name="business-inquiry" data-start={start} data-sending={sending || undefined} aria-label="Send a project note" method="POST" noValidate={ready} data-off={status === 'sent' || undefined} onSubmit={submit}>
        <input type="hidden" name="form-name" value="business-inquiry" />
        <p hidden><label>Do not fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
        <div className="iq-f iq-wide">
          <label htmlFor={`${id}m`}>What do you need?</label>
          <small id={`${id}h`}>{hint} Please leave out account or customer data.</small>
          <textarea id={`${id}m`} data-field name="message" rows={short ? 3 : 4} required {...watch('message')} />
          {warning('message')}
        </div>
        <div className="iq-f">
          <label htmlFor={`${id}n`}>Your name</label>
          <input id={`${id}n`} data-field name="name" autoComplete="name" required {...watch('name')} />
          {warning('name')}
        </div>
        <div className="iq-f">
          <label htmlFor={`${id}c`}>Email or phone</label>
          <input id={`${id}c`} data-field name="contact" autoComplete="email" required {...watch('contact')} />
          {warning('contact')}
        </div>
        {/* A text box out of view, not type="hidden": React would put that kind's first value back on every update. */}
        {short ? <p hidden><input name="topic" aria-label="Topic" defaultValue={preset} tabIndex={-1} autoComplete="off" /></p> : <div className="iq-f iq-wide">
          <label htmlFor={`${id}t`}>Topic <span>(optional)</span></label>
          <select id={`${id}t`} name="topic" defaultValue={preset} disabled={sending}>
            <option value="">Pick one if it helps</option>
            {CONTACT_TOPICS.map((option) => <option key={option} value={option}>{topicNames[option]}</option>)}
          </select>
        </div>}
        <button className="btn" type="submit" aria-disabled={sending || undefined}>{sending ? 'Sending' : 'Send your note'}</button>
        <p className="iq-status" role="status">
          {status === 'missing' && `${unsure ? '' : 'Not sent yet. '}Check the marked boxes.`}
          {failed === 'unsure' && <span data-off={status !== 'failed' || undefined}>We couldn’t confirm that went through, and your note is still here. Call or text us at <a href={TEL}>{PHONE}</a> to check, or send it again.</span>}
          {failed === 'no' && <span data-off={status !== 'failed' || undefined}>That didn’t send, and your note is still here. Try again, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call <a href={TEL}>{PHONE}</a>.</span>}
        </p>
      </form>
      {status === 'sent' && (
        <div className="iq-done" ref={done} tabIndex={-1} role="status">
          <h3>Note received.</h3>
          <p>Thank you. We reply within 2 Guam business days.</p>
          <button type="button" className="more-link" onClick={() => { setFailed(false); setStatus('idle'); }}>Send another note</button>
        </div>
      )}
    </div>
  );
}
