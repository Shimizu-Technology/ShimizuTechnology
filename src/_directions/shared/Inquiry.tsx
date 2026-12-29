import { useId, useState, type FormEvent } from 'react';
import { CONTACT_TOPICS, type ContactTopic } from '../../lib/contactTopic';

/** Could be an email address, or has enough digits for a Guam phone number. */
const canReach = (contact: string) => /^\S+@\S+\.\S{2,}$/.test(contact) || (/^[\d\s()+.x-]+$/i.test(contact) && contact.replace(/\D/g, '').length >= 7);

type Field = HTMLInputElement | HTMLTextAreaElement;
const missing: Record<string, string> = { name: 'Please add your name.', contact: 'Please add an email or phone number.', message: 'Please tell us a little about it.' };

/**
 * The site's inquiry form with its real form name, field names and spam trap.
 * In a direction preview nothing is ever posted: submit only checks the fields.
 */
export default function Inquiry({ topic = '', button = 'Send your note', short = false }: { topic?: ContactTopic | ''; button?: string; /** Leaves out the optional topic. */ short?: boolean }) {
  const id = useId();
  const [wrong, setWrong] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'missing' | 'ok'>('idle');

  const problem = ({ name, value }: Field) => {
    const text = value.trim();
    if (!text) return missing[name];
    return name === 'contact' && !canReach(text) ? 'Please check this email or phone number.' : '';
  };
  const mark = (field: Field) => setWrong((now) => ({ ...now, [field.name]: problem(field) }));

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = [...event.currentTarget.querySelectorAll<Field>('[data-field]')];
    fields.forEach(mark);
    const first = fields.find(problem);
    setStatus(first ? 'missing' : 'ok');
    first?.focus();
  }
  /** Leaving a filled box checks it, and typing clears a warning once it's fixed. An empty box is only marked on send. */
  const watch = (name: string) => ({
    'aria-invalid': !!wrong[name] || undefined,
    'aria-describedby': [wrong[name] && `${id}${name}`, name === 'message' && `${id}h`].filter(Boolean).join(' ') || undefined,
    onBlur: ({ target }: { target: Field }) => { if (target.value.trim()) mark(target); },
    onChange: ({ target }: { target: Field }) => { if (wrong[name] && !problem(target)) mark(target); },
  });
  /** Its line is always there, so a warning never moves the page. */
  const warning = (name: string) => <small id={`${id}${name}`} className="iq-bad">{wrong[name]}</small>;

  return (
    <form className="iq" name="business-inquiry" aria-label="Send a project note" noValidate onSubmit={submit}>
      <input type="hidden" name="form-name" value="business-inquiry" />
      <p hidden><label>Do not fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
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
      <div className="iq-f iq-wide">
        <label htmlFor={`${id}m`}>What would you like to improve?</label>
        <small id={`${id}h`}>A sentence or two is plenty. Please leave out account or customer data.</small>
        <textarea id={`${id}m`} data-field name="message" rows={short ? 3 : 4} required {...watch('message')} />
        {warning('message')}
      </div>
      {!short && <div className="iq-f iq-wide">
        <label htmlFor={`${id}t`}>Topic <span>(optional)</span></label>
        <select id={`${id}t`} name="topic" defaultValue={topic}>
          <option value="">Pick one if it helps</option>
          {CONTACT_TOPICS.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>}
      <button className="btn" type="submit">{button}</button>
      <p className="iq-status" role="status">
        {status === 'missing' && 'Not sent yet. Check the marked boxes.'}
        {status === 'ok' && 'This is a preview. Nothing was sent.'}
      </p>
    </form>
  );
}
