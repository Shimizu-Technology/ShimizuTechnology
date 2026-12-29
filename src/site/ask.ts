import type { MouseEvent } from 'react';
import { goToForm, isSending } from './shared/form';

let filled = '';

/** Goes to the form with a first line in the note, unless they already wrote something there. */
export default function askFor(event: MouseEvent, words: string) {
  const box = document.querySelector<HTMLTextAreaElement>('#contact [name="message"]');
  if (box && !isSending(box.form) && (!box.value.trim() || box.value === filled)) { filled = words; box.value = words; }
  goToForm(event);
}
