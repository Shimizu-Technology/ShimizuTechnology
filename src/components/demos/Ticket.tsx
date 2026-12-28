import { QR_PATH, QR_SIZE } from './qr';

const Code = ({ x, y, size }: { x: number; y: number; size: number }) => (
  <path d={QR_PATH} transform={`translate(${x} ${y}) scale(${size / QR_SIZE})`} fill="#17120f" shapeRendering="crispEdges" />
);

/** A drawn ticket under a drawn phone. The code is real: it opens hafapass.shimizu-technology.com. */
export default function Ticket({ scanning }: { scanning: boolean }) {
  return (
    <svg className="ticket" data-scanning={scanning || undefined} viewBox="0 0 480 506" role="img"
      aria-label="A concert ticket for a made-up event, Night Tide Live, with a phone held over its QR code">
      <defs>
        <mask id="notch"><rect width="300" height="450" rx="16" fill="#fff" /><circle cx="0" cy="262" r="15" /><circle cx="300" cy="262" r="15" /></mask>
        <clipPath id="art"><path d="M0 16A16 16 0 0 1 16 0H284A16 16 0 0 1 300 16V262H0Z" /></clipPath>
        <clipPath id="glass"><rect x="11" y="11" width="184" height="318" rx="20" /></clipPath>
      </defs>
      <g transform="translate(18 30) rotate(-5 150 225)">
        <g mask="url(#notch)">
          <rect width="300" height="450" fill="#fff8ea" />
          <g clipPath="url(#art)">
            <rect width="300" height="262" fill="#231a63" />
            <circle cx="150" cy="150" r="50" fill="#ffd60a" />
            <path d="M0 178q25-24 50 0t50 0 50 0 50 0 50 0 50 0V262H0Z" fill="#3b46d6" />
            <path d="M-20 204q25-24 50 0t50 0 50 0 50 0 50 0 50 0 50 0V262H-20Z" fill="#16a39a" />
            <path d="M0 232q25-24 50 0t50 0 50 0 50 0 50 0 50 0V262H0Z" fill="#0d5c63" />
            <g transform="translate(0 28)">
              <path d="M52 206C66 164 70 132 62 92" stroke="#120c38" strokeWidth="9" fill="none" strokeLinecap="round" />
              <path d="M62 94C44 70 22 70 6 84 26 82 42 88 62 94ZM62 94C40 90 22 104 16 126 32 110 46 100 62 94ZM62 94C64 68 84 54 106 60 88 68 76 78 62 94ZM62 94C86 84 106 92 114 114 98 100 80 96 62 94ZM62 94C54 74 56 52 72 38 70 58 70 76 62 94Z" fill="#120c38" />
            </g>
          </g>
          <text x="20" y="46" className="t-name">NIGHT TIDE LIVE</text>
          <text x="21" y="70" className="t-tiny">Made-up event</text>
          <path d="M22 262H278" stroke="#17120f" strokeWidth="3" strokeDasharray="1 9" strokeLinecap="round" />
          <text x="22" y="306" className="t-row">General</text><text x="22" y="327" className="t-row">Admission</text>
          <text x="22" y="372" className="t-small">Rowan</text><text x="22" y="391" className="t-small">Fairgrove</text>
          <Code x={142} y={290} size={138} />
        </g>
      </g>
      <g transform="translate(248 128) rotate(7 103 170)">
        <rect width="206" height="340" rx="30" fill="#17120f" />
        <g clipPath="url(#glass)">
          <rect x="11" y="11" width="184" height="318" fill="#fff8ea" />
          <g transform="rotate(-5 103 170)"><Code x={29} y={92} size={148} /></g>
          <rect x="11" y="11" width="184" height="50" fill="#0b5d45" />
          <text x="103" y="43" textAnchor="middle" className="t-app">Check-in</text>
          <rect x="11" y="281" width="184" height="50" fill="#0b5d45" />
          <text x="103" y="312" textAnchor="middle" className="t-app">ENTRY</text>
          <path d="M22 104V84H42M164 84H184V104M184 228V248H164M42 248H22V228" fill="none" stroke="#e8441a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect className="t-line" x="18" y="86" width="170" height="6" fill="#e8441a" />
        </g>
      </g>
    </svg>
  );
}
