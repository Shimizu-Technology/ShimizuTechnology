import { img } from './images';
import { altFor, type Shot } from './projects';

/** Wide screens that have their own phone version, so the words stay readable. */
const onPhones: Record<string, [string, number, number]> = {
  'mo-calendar': ['mo-calendar-m', 780, 860],
  'pay-wide': ['pay-wide-m', 1000, 1068],
  'golf-wide': ['golf-wide-m', 1000, 1068],
  'gpt-wide': ['gpt-wide-m', 1000, 1068],
  'aire-wide': ['aire-wide-m', 1000, 1068],
  'aire-approvals': ['aire-approvals-m', 624, 446],
  'aire-kiosk': ['aire-kiosk-m', 430, 470],
  'mo-wide': ['mo-wide-m', 1000, 1068],
};

export default function Picture({ shot, eager = false }: { shot: Omit<Shot, 'caption'>; eager?: boolean }) {
  const phone = onPhones[shot.src];
  const image = <img src={img(shot.src)} width={shot.width} height={shot.height} alt={altFor(shot)} loading={eager ? 'eager' : 'lazy'} />;
  if (!phone) return image;
  return <picture><source media="(max-width: 699px)" srcSet={img(phone[0])} width={phone[1]} height={phone[2]} />{image}</picture>;
}
