import type { MouseEvent } from 'react';
import { goToForm } from '../shared/Header';

let filled = '';

/** Goes to the form with a first line in the note, unless they already wrote something there. */
export default function askFor(event: MouseEvent, words: string) {
  const box = document.querySelector<HTMLTextAreaElement>('#contact [name="message"]');
  if (box && (!box.value.trim() || box.value === filled)) { filled = words; box.value = words; }
  goToForm(event);
}
