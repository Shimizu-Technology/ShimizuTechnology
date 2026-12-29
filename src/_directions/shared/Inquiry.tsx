import { useId, useState, type FormEvent } from 'react';
import { CONTACT_TOPICS, type ContactTopic } from '../../lib/contactTopic';

/**
 * The site's inquiry form with its real form name, field names and spam trap.
 * In a direction preview nothing is ever posted: submit only checks the fields.
 */
export default function Inquiry({ topic = '', button = 'Send your note', short = false }: { topic?: ContactTopic | ''; button?: string; /** Leaves out the optional topic. */ short?: boolean }) {
  const id = useId();
  const [status, setStatus] = useState<'idle' | 'missing' | 'ok'>('idle');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = [...event.currentTarget.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-field]')];
    const empty = fields.find((field) => !field.value.trim());
    setStatus(empty ? 'missing' : 'ok');
    empty?.focus();
  }

  return (
    <form className="iq" name="business-inquiry" aria-label="Send a project note" noValidate onSubmit={submit}>
      <input type="hidden" name="form-name" value="business-inquiry" />
      <p hidden><label>Do not fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <div className="iq-f">
        <label htmlFor={`${id}n`}>Your name</label>
        <input id={`${id}n`} data-field name="name" autoComplete="name" required />
      </div>
      <div className="iq-f">
        <label htmlFor={`${id}c`}>Email or phone</label>
        <input id={`${id}c`} data-field name="contact" autoComplete="email" required />
      </div>
      <div className="iq-f iq-wide">
        <label htmlFor={`${id}m`}>What would you like to improve?</label>
        <textarea id={`${id}m`} data-field name="message" rows={short ? 3 : 4} required aria-describedby={`${id}h`} />
        <small id={`${id}h`}>A sentence or two is plenty. Please leave out account or customer data.</small>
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
        {status === 'missing' && 'We need your name, a way to reach you, and a short note.'}
        {status === 'ok' && 'This is a design preview, so nothing was sent.'}
      </p>
    </form>
  );
}
