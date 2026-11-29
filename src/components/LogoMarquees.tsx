import { Pause, Play } from 'lucide-react';
import { useState, type PointerEvent } from 'react';

const clientLogos = [
  { id: 'marianas', name: 'Marianas Open', src: 'clients/marianas-open-white.webp', width: 386, height: 536 },
  { id: 'aire', name: 'AIRE Services', src: 'clients/aire-white.webp', width: 312, height: 142 },
  { id: 'cornerstone', name: 'Cornerstone Accounting', src: 'clients/cornerstone-white.webp', width: 213, height: 81 },
  { id: 'make-a-wish', name: 'Make-A-Wish Guam and CNMI', src: 'clients/make-a-wish-white.webp', width: 208, height: 58 },
  { id: 'giaa', name: 'Guam International Airport Authority', src: 'clients/giaa-white.webp', width: 244, height: 182 },
  { id: 'hafaloha', name: 'Hafaloha', src: 'clients/hafaloha-white.webp', width: 320, height: 102 },
  { id: 'csg', name: 'Code School of Guam', src: 'clients/csg-white.webp', width: 359, height: 176 },
];

const productLogos = [
  { id: 'hafapass', name: 'HafaPass', src: 'products/hafapass.svg', width: 64, height: 64 },
  { id: 'hafagolf', name: 'HafaGolf', src: 'products/hafagolf.svg', width: 32, height: 32 },
  { id: 'hafagpt', name: 'HåfaGPT', src: 'products/hafagpt.svg', width: 48, height: 48 },
  { id: 'hafa-recipes', name: 'Hafa Recipes', src: 'products/hafa-recipes-white.webp', width: 59, height: 96 },
  { id: 'tracebuddy', name: 'TraceBuddy', src: 'tracebuddy-icon.webp', width: 512, height: 512 },
  { id: 'hafa-code', name: 'Hafa Code', src: 'products/hafa-code.svg', width: 64, height: 64 },
];

function LogoRow({ products = false }: { products?: boolean }) {
  const [touching, setTouching] = useState(false);
  const logos = products ? productLogos : clientLogos;
  const labelId = products ? 'product-logos-label' : 'client-logos-label';

  function pauseOnTouch(event: PointerEvent) {
    if (event.pointerType === 'touch') setTouching(true);
  }

  return (
    <div className={products ? 'logo-row logo-row-products' : 'logo-row'}>
      <h2 id={labelId} className="marketing-label">{products ? 'Our products' : 'Built with Guam teams'}</h2>
      <div className="logo-marquee" data-touching={touching || undefined} onPointerDown={pauseOnTouch}
        onPointerUp={() => setTouching(false)} onPointerCancel={() => setTouching(false)}
        onLostPointerCapture={() => setTouching(false)}>
        <div className="logo-marquee-track">
          {[false, true].map((copy) => (
            <ul key={String(copy)} role="list" className="logo-marquee-list"
              aria-labelledby={copy ? undefined : labelId} aria-hidden={copy || undefined}>
              {logos.map(({ id, name, src, width, height }) => (
                <li key={id} className={`logo-marquee-item logo-marquee-${id}`}>
                  <img src={`/images/${src}`} alt={products || copy ? '' : name} width={width} height={height} decoding="async" />
                  {products && <span>{name}</span>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LogoMarquees() {
  const [paused, setPaused] = useState(false);
  const MotionIcon = paused ? Play : Pause;

  return (
    <div className="logo-marquees" data-paused={paused || undefined}>
      <LogoRow />
      <LogoRow products />
      <button className="logo-motion-toggle" type="button" aria-pressed={paused} aria-label="Pause logo scrolling"
        onClick={() => setPaused((previous) => !previous)}>
        <MotionIcon size={15} aria-hidden="true" />
      </button>
    </div>
  );
}
