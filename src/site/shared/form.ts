import type { MouseEvent } from 'react';
import { resolveContactTopic } from '../../lib/contactTopic';

type Field = HTMLInputElement | HTMLTextAreaElement;

/**
 * Moves to the form on this page instead of opening the contact page, so a half-written note is never lost.
 * With a mouse or keyboard the cursor goes to the first empty field. On a touch screen that would open the keyboard
 * over the phone number, so only the reading position moves. A page without the form follows the link.
 */
export function goToForm(event: MouseEvent) {
  const form = document.querySelector<HTMLFormElement>('#contact form');
  if (!form || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const fields = [...form.querySelectorAll<Field>('[data-field]')];

  // The link says what it's about, unless they've started a note and picked a topic themselves.
  const { href } = event.currentTarget as HTMLAnchorElement;
  const about = resolveContactTopic(new URL(href, window.location.href).searchParams.get('topic'));
  const topic = form.elements.namedItem('topic') as HTMLSelectElement | HTMLInputElement | null;
  if (about && topic && !(topic.value && topic instanceof HTMLSelectElement && fields.some((field) => field.value.trim()))) topic.value = about;

  document.getElementById('contact')?.scrollIntoView();
  if (window.matchMedia('(pointer: coarse)').matches) document.getElementById('ct-title')?.focus({ preventScroll: true });
  else (fields.find((field) => !field.value.trim()) ?? fields[fields.length - 1])?.focus({ preventScroll: true });
}
