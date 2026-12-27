import Swatch from './Swatch.jsx';
import { SECTORS } from './data.js';

// The picture on the home page: needles as towers, thread as cables, and cloth as the road.
const CLOTHS = SECTORS.slice(0, 10);
const A = 120, B = 420, W = 540, TOP = 54, DECK = 400;
const sag = (x) => (x < A ? TOP + (DECK - TOP) * ((A - x) / A) ** 1.5 : x > B ? TOP + (DECK - TOP) * ((x - B) / (W - B)) ** 1.5 : TOP + 270 * (1 - ((x - (A + B) / 2) / ((B - A) / 2)) ** 2));
const xs = Array.from({ length: W / 10 + 1 }, (_, i) => i * 10);
const cable = 'M' + xs.map((x) => `${x} ${sag(x).toFixed(1)}`).join('L');
const Needle = ({ x }) => <path fillRule="evenodd" fill="#FF9F1C" d={`M${x} 16c9 0 12 12 12 34 0 150-5 270-12 350-7-80-12-200-12-350 0-22 3-34 12-34zm0 16c-4 0-5 8-5 20s1 20 5 20 5-8 5-20-1-20-5-20z`} />;

export default function Bridge() {
  return (
    <div className="bridge" aria-hidden="true">
      <svg viewBox="0 0 540 400" preserveAspectRatio="xMaxYMax meet">
        <g stroke="#9DBBF7" strokeWidth="1.4" opacity="1">{xs.filter((x) => x % 20 === 0 && Math.abs(x - A) > 14 && Math.abs(x - B) > 14).map((x) => <path key={x} d={`M${x} ${sag(x)}V${DECK}`} />)}</g>
        <Needle x={A} /><Needle x={B} />
        <path className="thread" pathLength="1" d={cable} fill="none" stroke="#1F63E9" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="road">{[...CLOTHS, ...CLOTHS].map((s, i) => <Swatch key={i} sector={s} />)}</div>
    </div>
  );
}
