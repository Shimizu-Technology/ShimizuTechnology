import type { MouseEvent } from 'react';
import { resolveContactTopic } from '../../lib/contactTopic';

type Field = HTMLInputElement | HTMLTextAreaElement;

/** While a note is on its way, nothing on the page may change it. The form says so itself. */
export const isSending = (form: HTMLFormElement | null) => form?.dataset.sending !== undefined;

function showForm() {
  document.getElementById('contact')?.scrollIntoView();
  document.getElementById('ct-title')?.focus({ preventScroll: true });
}

/**
 * Moves to the form on this page instead of opening the contact page, so a half-written note is never lost.
 * With a mouse or keyboard the cursor goes to the first empty field. On a touch screen that would open the keyboard
 * over the phone number, so only the reading position moves. A page without the form follows the link.
 */
export function goToForm(event: MouseEvent) {
  const form = document.querySelector<HTMLFormElement>('#contact form');
  if (!form || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (isSending(form)) { showForm(); return; }
  const fields = [...form.querySelectorAll<Field>('[data-field]')];

  // The link says what it's about, unless they've started a note and picked a topic themselves.
  const about = resolveContactTopic((event.currentTarget as HTMLElement).dataset.topic);
  const topic = form.elements.namedItem('topic') as HTMLSelectElement | HTMLInputElement | null;
  if (about && topic && !(topic.value && topic instanceof HTMLSelectElement && fields.some((field) => field.value.trim()))) topic.value = about;

  showForm();
  if (!window.matchMedia('(pointer: coarse)').matches) {
    const next = fields.find((field) => !field.value.trim()) ?? fields[fields.length - 1];
    next.focus({ preventScroll: true });
    // Only moves when that field is still out of view.
    next.scrollIntoView({ block: 'nearest' });
  }
}

const kept = 'half-written-note';
const names = ['message', 'name', 'contact', 'topic'];
const fresh = 5 * 60_000;
const onContact = () => /^\/contact(\/|$)/.test(window.location.pathname);

export function dropNote() {
  try { sessionStorage.removeItem(kept); } catch { /* No storage here, so nothing was kept. */ }
}

/**
 * The header and footer open the contact page. A note someone has begun here goes along, for that one visit:
 * the address it opens carries a one-time number, and only that address gets the note back.
 * A note that's being sent stays put, and the link shows it instead, so they see whether it arrived.
 */
export function carryNote(event: MouseEvent) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  dropNote();
  const form = document.querySelector<HTMLFormElement>('#contact form');
  if (!form) return;
  if (isSending(form)) { event.preventDefault(); showForm(); return; }
  const begun = [...form.querySelectorAll<Field>('[data-field]')].some(({ value }) => value.trim() && value !== form.dataset.start);
  if (!begun) return;
  const data = new FormData(form);
  const id = Math.random().toString(36).slice(2);
  const note = { id, at: Date.now(), values: names.map((name) => data.get(name) ?? '') };
  try { sessionStorage.setItem(kept, JSON.stringify(note)); } catch { return; /* No storage here, so the browser's own Back still has it. */ }
  event.preventDefault();
  window.location.assign(`/contact/?note=${id}`);
}

/** Any page but the contact page means they went elsewhere, so a note on its way there is let go. */
export const dropStrayNote = () => { if (!onContact()) dropNote(); };

/**
 * Puts a carried note in the contact page's form, once, and says whether there was one.
 * Only at the address that carries its number, within a few minutes, and never under another topic.
 */
export function takeNote(form: HTMLFormElement) {
  const url = new URL(window.location.href);
  const id = url.searchParams.get('note');
  if (id !== null) {
    url.searchParams.delete('note');
    window.history.replaceState(window.history.state, '', url);
  }
  let note: { id: string; at: number; values: string[] } | null = null;
  try { note = JSON.parse(sessionStorage.getItem(kept) ?? 'null'); } catch { /* Not a note of ours. */ }
  dropNote();
  if (!onContact() || !id || note?.id !== id || !Array.isArray(note.values)) return false;
  const age = Date.now() - note.at;
  const { values } = note;
  const linked = resolveContactTopic(url.searchParams.get('topic'));
  if (!(age >= 0 && age < fresh) || (linked && linked !== values[names.indexOf('topic')])) return false;
  names.forEach((name, index) => {
    const field = form.elements.namedItem(name) as Field | HTMLSelectElement | null;
    if (field && values[index] && !field.value) field.value = values[index];
  });
  return true;
}
