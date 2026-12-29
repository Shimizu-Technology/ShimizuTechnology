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

/**
 * The header, menu and footer open the contact page. When someone has begun a note on this page, or it's being sent,
 * the link shows them that note instead. A line we put there ourselves isn't a note.
 */
export function openContact(event: MouseEvent) {
  const form = document.querySelector<HTMLFormElement>('#contact form');
  if (!form || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const begun = [...form.querySelectorAll<Field>('[data-field]')].some(({ value }) => value.trim() && value !== form.dataset.start);
  if (!begun && !isSending(form)) return;
  event.preventDefault();
  showForm();
}
