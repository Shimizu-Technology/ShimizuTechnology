import { Fragment, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { img } from './shared/images';
import turtle from './img/p/turtle.svg?url';

const Tick = ({ size = 16 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

const waiting = ['Sable Birchcombe', 'Hollis Alder', 'Ione Stonecrop', 'Beck Silverby'];

/** GIAA's group board. Staff drag golfers there; here a tap moves them, and moves them back. */
export function Foursome() {
  const [hole, setHole] = useState<string[]>([]);
  const full = hole.length === 4;
  const board = useRef<HTMLDivElement>(null);
  /** The pressed button goes away, so the keyboard moves to the next golfer in that column, or to the other column. */
  const move = (next: string[], from: 0 | 1, at: number) => {
    flushSync(() => setHole(next));
    const [side, other] = [from, 1 - from].map((index) => [...board.current!.querySelectorAll('ul')[index].children]);
    const button = (items: Element[]) => items.map((item) => item.querySelector('button')).find(Boolean);
    (button([...side.slice(at), ...side.slice(0, at)]) ?? button(other))?.focus({ preventScroll: true });
  };
  return (
    <div className="four" data-full={full || undefined}>
      <div className="four-bar"><b>Tournament Admin</b><span>Groups</span></div>
      <div className="four-in" ref={board}>
        <div>
          <p className="four-title">No group yet <span>{4 - hole.length}</span></p>
          <ul>
            {waiting.map((name, index) => (
              <li key={name}>{hole.includes(name)
                ? <span className="four-gap" aria-hidden="true" />
                : <button type="button" onClick={() => move([...hole, name], 0, index)} aria-label={`Put ${name} on hole 10`}>{name}<i aria-hidden="true">+</i></button>}
              </li>
            ))}
          </ul>
        </div>
        <div className="four-hole">
          <p className="four-title" role="status">Hole 10 <span>{full ? <><Tick size={14} />Complete</> : `${hole.length} of 4`}</span></p>
          <ul>
            {[0, 1, 2, 3].map((spot) => (
              <li key={spot}>{hole[spot]
                ? <button type="button" onClick={() => move(hole.filter((name) => name !== hole[spot]), 1, spot)} aria-label={`Take ${hole[spot]} off hole 10`}>{hole[spot]}<i aria-hidden="true">−</i></button>
                : <span className="four-gap">Open spot</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const grades = ['A', 'B', 'C', 'Redo'];

/** CSG Learn from both sides: the instructor grades, the student sees it. */
export function Grading() {
  const [grade, setGrade] = useState('');
  const [words, setWords] = useState('');
  const [sent, setSent] = useState(false);
  const first = useRef<HTMLButtonElement>(null);
  // The button is off until a grade is picked again, so the keyboard goes back to the first one.
  const again = () => { flushSync(() => { setGrade(''); setWords(''); setSent(false); }); first.current?.focus({ preventScroll: true }); };
  return (
    <div className="mark">
      <div className="mark-work">
        <p className="mark-side">The instructor</p>
        <p className="mark-name"><b>Building a REST Endpoint</b><span>Maya Santos</span></p>
        <div className="mark-grades" role="group" aria-label="Grade">
          {grades.map((name, index) => <button key={name} ref={index ? undefined : first} type="button" aria-pressed={grade === name} disabled={sent} onClick={() => setGrade(name)}>{name}</button>)}
        </div>
        <label htmlFor="mark-words">Feedback for Maya</label>
        <input id="mark-words" value={words} maxLength={40} disabled={sent} autoComplete="off" placeholder="Type a few words" onChange={(event) => setWords(event.target.value)} />
        <button className="mark-save" type="button" disabled={!grade} onClick={() => (sent ? again() : setSent(true))}>{sent ? 'Start over' : 'Save grade'}</button>
      </div>
      <div className="mark-seen" role="status">
        <p className="mark-side">What Maya sees</p>
        <p className="mark-card" data-sent={sent ? grade : undefined}>
          <i aria-hidden="true">{sent ? (grade === 'Redo' ? '↺' : grade) : '…'}</i>
          <span><b>Building a REST Endpoint</b><span>{!sent ? 'Waiting on your instructor' : <>{grade === 'Redo' ? 'Redo requested' : `Graded ${grade}`}{words.trim() && <q>{words.trim()}</q>}</>}</span></span>
        </p>
      </div>
    </div>
  );
}

/** The first story in HåfaGPT, word for word: "Håfa Adai, Maria!" */
const story = [
  { english: 'Hello! Are you well?', words: [['Håfa', 'what', 'HAH-fah', ' '], ['Adai', 'hey/hi (greeting particle)', 'ah-DYE', '! '], ['Kao', 'question marker (are/is)', 'kow', ' '], ['maolek', 'good, well', 'mow-LEK', ' '], ['hao', 'you', 'how', '?']] },
  { english: 'Hello! Yes, I’m well. And you?', words: [['Håfa', 'what', 'HAH-fah', ' '], ['Adai', 'hey/hi', 'ah-DYE', '! '], ['Hunggan', 'yes', 'HOONG-gahn', ', '], ['maolek', 'good, well', 'mow-LEK', ' '], ['yu’', 'I/me', 'dzoo', '. '], ['Hågu', 'you (and you?)', 'HAH-goo', '?']] },
  { english: 'I’m well too. Thank you!', words: [['Maolek', 'good, well', 'mow-LEK', ' '], ['yu’', 'I/me', 'dzoo', ' '], ['lokkue’', 'also, too', 'lok-KWAY', '. '], ['Si', '(name marker)', 'see', ' '], ['Yu’us', 'God', 'DZOO-us', ' '], ['ma’åse’', 'have mercy (thank you)', 'mah-AH-say', '!']] },
] as const;

export function TapAWord() {
  const [line, setLine] = useState(0);
  const [at, setAt] = useState(0);
  const [english, setEnglish] = useState(false);
  const { words, english: meaning } = story[line];
  const [word, means, sound] = words[at];
  const next = () => { setLine((line + 1) % story.length); setAt(0); setEnglish(false); };
  return (
    <div className="tap">
      <div className="tap-bar"><b>Håfa Adai, Maria!</b><span>{line + 1} of {story.length}</span></div>
      <p className="tap-line" lang="ch">
        {words.map(([text, , , after], index) => (
          <Fragment key={`${line}-${index}`}><span><button type="button" aria-pressed={at === index} onClick={() => setAt(index)}>{text}</button>{after.trim()}</span>{' '}</Fragment>
        ))}
      </p>
      <p className="tap-word" role="status"><b lang="ch">{word}</b><span>/{sound}/</span><strong>{means}</strong></p>
      <div className="tap-foot">
        <button type="button" aria-pressed={english} onClick={() => setEnglish(!english)}>{english ? meaning : 'Show the English'}</button>
        <button type="button" onClick={next}>{line === story.length - 1 ? 'First line' : 'Next line'}</button>
      </div>
    </div>
  );
}

/** Amounts for four, in 24ths, so every size comes out exact. */
const kelaguen = [
  [36, 'lb', 'Boneless chicken thighs'], [8, 'cup', 'Lemon juice'], [18, 'cup', 'Grated fresh coconut'],
  [96, '', 'Green onions'], [24, '', 'Red chile'], [12, 'tsp', 'Sea salt'],
] as const;
const parts: Record<number, string> = { 0: '', 3: '⅛', 4: '⅙', 6: '¼', 8: '⅓', 9: '⅜', 12: '½', 15: '⅝', 16: '⅔', 18: '¾', 20: '⅚', 21: '⅞' };
const amount = (of24: number) => `${Math.floor(of24 / 24) || ''}${parts[of24 % 24]}`;

/** Håfa Recipes' own Chicken Kelaguen, scaled. */
export function Servings() {
  const [people, setPeople] = useState(4);
  const [have, setHave] = useState<string[]>([]);
  return (
    <div className="serve">
      <div className="serve-pic"><img src={img('p/kelaguen')} width="1000" height="598" alt="Chicken Kelaguen in a bowl, with a wedge of lime" /></div>
      <div className="serve-in">
        <div className="serve-top">
          <p><b>Chicken Kelaguen</b><span role="status">{people} servings</span></p>
          <div role="group" aria-label="Servings">
            {/* Not `disabled`, which would drop the keyboard’s place at the last step. */}
            <button type="button" aria-label="Two fewer servings" aria-disabled={people === 2} onClick={() => { if (people > 2) setPeople(people - 2); }}>−</button>
            <button type="button" aria-label="Two more servings" aria-disabled={people === 12} onClick={() => { if (people < 12) setPeople(people + 2); }}>+</button>
          </div>
        </div>
        <ul>
          {kelaguen.map(([of24, unit, name]) => {
            const on = have.includes(name);
            return (
              <li key={name}>
                <button type="button" aria-pressed={on} onClick={() => setHave(on ? have.filter((other) => other !== name) : [...have, name])}>
                  <i aria-hidden="true">{on && <Tick size={14} />}</i><span><b>{amount((of24 * people) / 4)}{unit && ` ${unit}`}</b><span>{name}</span></span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

const paints = [['Green', '#5fb84f'], ['Yellow', '#f8cf3c'], ['Orange', '#f59d1f'], ['Red', '#d83344'], ['Blue', '#3d9be9'], ['Brown', '#a9693b']] as const;
const SIDE = 720;

/** TraceBuddy's fill tool on TraceBuddy's own turtle. A tap fills up to the lines, so it never gets in the way of scrolling. */
export function FillIn() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paint, setPaint] = useState(0);
  const [filled, setFilled] = useState(0);
  // Every space between the lines: which one each pixel is in, and a point inside each for the keyboard.
  const areas = useRef<{ map: Int16Array; list: { x: number; y: number }[] } | null>(null);
  const [at, setAt] = useState(-1);
  const [said, setSaid] = useState('');

  useEffect(() => {
    const picture = new Image();
    let gone = false;
    picture.onload = () => {
      const pen = canvas.current?.getContext('2d', { willReadFrequently: true });
      if (gone || !pen) return;
      pen.clearRect(0, 0, SIDE, SIDE);
      pen.drawImage(picture, 0, 0, SIDE, SIDE);
      const { data } = pen.getImageData(0, 0, SIDE, SIDE);
      const map = new Int16Array(SIDE * SIDE).fill(-1);
      const list: { x: number; y: number }[] = [];
      for (let start = 0; start < map.length; start += 1) {
        if (map[start] !== -1 || data[start * 4 + 3] > 128) continue;
        const inside = [start];
        map[start] = list.length;
        for (let read = 0; read < inside.length; read += 1) {
          const spot = inside[read];
          const x = spot % SIDE;
          for (const near of [x > 0 ? spot - 1 : -1, x < SIDE - 1 ? spot + 1 : -1, spot - SIDE, spot + SIDE]) {
            if (near >= 0 && near < map.length && map[near] === -1 && data[near * 4 + 3] <= 128) { map[near] = list.length; inside.push(near); }
          }
        }
        // The first area is the paper around the turtle. Specks between lines aren't worth a stop.
        if (list.length && inside.length < 160) { inside.forEach((spot) => { map[spot] = -2; }); continue; }
        const middle = inside[inside.length >> 1];
        list.push({ x: middle % SIDE, y: Math.floor(middle / SIDE) });
      }
      areas.current = { map, list };
    };
    picture.src = turtle;
    return () => { gone = true; };
  }, []);

  const fill = (area: number) => {
    const pen = canvas.current?.getContext('2d', { willReadFrequently: true });
    if (!pen || !areas.current || area < 1) return;
    const { map } = areas.current;
    const color = parseInt(paints[paint][1].slice(1), 16);
    const [red, green, blue] = [color >> 16, (color >> 8) & 255, color & 255];
    const layer = pen.getImageData(0, 0, SIDE, SIDE);
    for (let spot = 0; spot < map.length; spot += 1) {
      // One pixel under the soft edge of the line too, so no pale rim is left.
      if (map[spot] !== area && !(map[spot] < 0 && layer.data[spot * 4 + 3] < 250 && [spot - 1, spot + 1, spot - SIDE, spot + SIDE].some((near) => map[near] === area))) continue;
      layer.data.set([red, green, blue, 255], spot * 4);
    }
    pen.putImageData(layer, 0, 0);
    setFilled((count) => count + 1);
    setSaid(`Part ${area} is ${paints[paint][0].toLowerCase()}`);
  };
  const tap = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!areas.current || event.detail === 0) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = Math.floor(((event.clientX - box.left) / box.width) * SIDE);
    const y = Math.floor(((event.clientY - box.top) / box.height) * SIDE);
    setAt(-1);
    fill(areas.current.map[y * SIDE + x]);
  };
  const keys = (event: React.KeyboardEvent) => {
    const count = areas.current?.list.length ?? 0;
    if (count < 2) return;
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (step) {
      event.preventDefault();
      const next = at < 1 ? 1 : ((at - 1 + step + count - 1) % (count - 1)) + 1;
      setAt(next); setSaid(`Part ${next} of ${count - 1}`);
    } else if ((event.key === 'Enter' || event.key === ' ') && at > 0) { event.preventDefault(); fill(at); }
  };
  const clear = () => {
    const pen = canvas.current?.getContext('2d', { willReadFrequently: true });
    if (!pen || !areas.current) return;
    const picture = new Image();
    picture.onload = () => { pen.clearRect(0, 0, SIDE, SIDE); pen.drawImage(picture, 0, 0, SIDE, SIDE); };
    picture.src = turtle;
    setFilled(0); setSaid('Cleared');
  };
  const spot = at > 0 ? areas.current?.list[at] : undefined;

  return (
    <div className="fill">
      <div className="fill-page">
        <canvas ref={canvas} width={SIDE} height={SIDE} tabIndex={0} role="application" onClick={tap} onKeyDown={keys}
          aria-label="Sea turtle to color in. Arrow keys move between its parts, and Enter fills one." />
        {spot && <i aria-hidden="true" style={{ left: `${(spot.x / SIDE) * 100}%`, top: `${(spot.y / SIDE) * 100}%` }} />}
      </div>
      <div className="fill-tools">
        <div role="group" aria-label="Color">
          {paints.map(([name, color], index) => <button key={name} type="button" aria-label={name} aria-pressed={paint === index} onClick={() => setPaint(index)}><i style={{ background: color }} /></button>)}
        </div>
        <button className="fill-clear" type="button" disabled={!filled} onClick={clear}>Start over</button>
      </div>
      <p className="sr" role="status">{said}</p>
    </div>
  );
}

const page = `<style>
  body { background: navy }
</style>
<h1>Hafa adai!</h1>
<p>I made this page.</p>
<details>
  <summary>Click me</summary>
  It works!
</details>`;
const base = '<style>body{margin:0;padding:22px 24px;background:#20262e;font:18px/1.5 system-ui,sans-serif}h1{margin:0 0 8px;font-size:30px;line-height:1.15}p{margin:0 0 16px}summary,button{display:inline-flex;align-items:center;min-height:44px;margin-bottom:10px;padding:0 20px;border:0;border-radius:22px;background:#d8302c;color:#fff;font:600 17px system-ui,sans-serif;cursor:pointer;list-style:none;touch-action:manipulation}summary::-webkit-details-marker{display:none}:focus-visible{outline:3px solid;outline-offset:3px}</style>';

/** Black or white, whichever reads better on the page's own background. */
function inkOn(body: HTMLElement) {
  const pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!pen) return '#fff';
  // What shows through a see-through background is the frame's own dark color.
  for (const color of ['#20262e', getComputedStyle(body).backgroundColor]) { pen.fillStyle = color; pen.fillRect(0, 0, 1, 1); }
  const [red, green, blue] = [...pen.getImageData(0, 0, 1, 1).data].map((part) => ((part / 255 + 0.055) / 1.055) ** 2.4);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue > 0.18 ? '#10181f' : '#fff';
}

/** Hafa Code's web page project. The browser draws whatever is typed, in a frame where scripts can't run. */
export function WebPage() {
  const [code, setCode] = useState(page);
  const frame = useRef<HTMLIFrameElement>(null);
  const draw = () => {
    const inside = frame.current?.contentDocument;
    if (!inside?.body) return;
    inside.body.innerHTML = base + code;
    inside.documentElement.style.color = inkOn(inside.body);
  };
  useEffect(draw, [code]);
  return (
    <div className="web">
      <div className="web-code">
        <div className="web-bar"><label htmlFor="web-code">index.html</label><button type="button" disabled={code === page} onClick={() => setCode(page)}>Start over</button></div>
        <textarea id="web-code" value={code} spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" onChange={(event) => setCode(event.target.value)} />
      </div>
      <div className="web-page">
        <p className="web-bar">Preview</p>
        {/* It can be read from here but can't run a script, open a window or send a form. */}
        <iframe ref={frame} title="Preview of the page" sandbox="allow-same-origin" onLoad={draw} />
      </div>
    </div>
  );
}
