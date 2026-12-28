import { useState } from 'react';
import { Key } from '../Key';

/** Entries as HåfaGPT's Greetings & Basics dictionary page shows them. */
const phrases = [
  ['buenas dihas', 'good morning'],
  ['buenas tåtdis', 'good afternoon'],
  ['buenas notchis', 'good evening'],
  ['bien binidu', 'welcome, greetings, hearty reception'],
  ['adiós', 'goodbye, farewell'],
] as const;

export default function Phrases() {
  const [at, setAt] = useState(0);
  return (
    <div className="phrases">
      <p className="phrase" role="status"><strong lang="ch">{phrases[at][0]}</strong> <span>{phrases[at][1]}</span></p>
      <div className="phrase-keys" role="group" aria-label="Chamorro phrases">
        {phrases.map(([words], index) => <Key key={words} lang="ch" aria-pressed={index === at} onClick={() => setAt(index)}>{words}</Key>)}
      </div>
    </div>
  );
}
