import { useState } from 'react';
import { Key } from '../Key';

/** The app's sample Chicken Kelaguen recipe, which serves four. Amounts are in 24ths, so halves and thirds stay exact. */
const base = 4;
const ingredients: [amount: number, unit: string, name: string][] = [
  [36, 'lb', 'boneless chicken thighs'], [8, 'cup', 'lemon juice'], [18, 'cup', 'grated fresh coconut'],
  [96, '', 'green onions'], [24, '', 'red chile'], [12, 'tsp', 'sea salt'],
];
const fractions: Record<number, string> = { 3: '⅛', 4: '⅙', 6: '¼', 8: '⅓', 9: '⅜', 12: '½', 15: '⅝', 16: '⅔', 18: '¾', 20: '⅚', 21: '⅞' };

function measure(amount: number, unit: string, servings: number) {
  const total = (amount * servings) / base;
  const text = `${Math.floor(total / 24) || ''}${fractions[total % 24] ?? ''}`;
  return unit ? `${text} ${unit}${unit === 'cup' && total > 24 ? 's' : ''}` : text;
}

export default function RecipeScale() {
  const [servings, setServings] = useState(base);
  return (
    <div className="recipe">
      <p className="recipe-title">Chicken Kelaguen</p>
      <div className="stepper" role="group" aria-label="Servings">
        <Key aria-label="Fewer servings" aria-disabled={servings === 2} onClick={() => setServings(Math.max(2, servings - 2))}>−</Key>
        <p role="status"><strong>{servings}</strong> servings</p>
        <Key aria-label="More servings" aria-disabled={servings === 40} onClick={() => setServings(Math.min(40, servings + 2))}>+</Key>
      </div>
      <ul>{ingredients.map(([amount, unit, name]) => <li key={name}><b>{measure(amount, unit, servings)}</b> {name}</li>)}</ul>
      <p className="demo-foot"><span>A sample recipe from the app.</span>
        <button type="button" className="lk" disabled={servings === base} onClick={() => setServings(base)}>Back to four</button></p>
    </div>
  );
}
