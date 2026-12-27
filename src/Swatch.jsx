import { useId } from 'react';
import { Plug, Wrench, Cog, Flame, Thermometer, AirVent, Truck, Car, Bike, Forklift, Package, Warehouse, Shield, SprayCan, Sprout, BrickWall, HardHat, Droplets, Hammer, PaintRoller, Grid2x2, ChefHat, CookingPot, Utensils, BedDouble, Calculator, Monitor, ConciergeBell, Coffee, Users, ClipboardList, ShoppingBag, Store, Headphones, PackageCheck, House, Baby, HeartHandshake, CarFront, BriefcaseBusiness } from 'lucide-react';

// Work outside textile gets a plain picture of the job.
const PIC = { Plug, Wrench, Cog, Flame, Thermometer, AirVent, Truck, Car, Bike, Forklift, Package, Warehouse, Shield, SprayCan, Sprout, BrickWall, HardHat, Droplets, Hammer, PaintRoller, Grid2x2, ChefHat, CookingPot, Utensils, BedDouble, Calculator, Monitor, ConciergeBell, Coffee, Users, ClipboardList, ShoppingBag, Store, Headphones, PackageCheck, House, Baby, HeartHandshake, CarFront };

// Each kind of work has its own cloth, so a card can be recognised without reading it.
const W = 'rgba(255,255,255,.85)', M = 'rgba(255,255,255,.4)', K = 'rgba(0,0,0,.22)';
const line = { fill: 'none', strokeLinecap: 'round' };
const CLOTH = {
  embroidery: [24, <><path d="M4 4l7 7m0-7l-7 7M16 16l7 7m0-7l-7 7" stroke={W} strokeWidth="2.4" {...line} /><path d="M17 5l4 4m0-4l-4 4M5 17l4 4m0-4l-4 4" stroke="#FFC45C" strokeWidth="1.8" {...line} /></>],
  stitching: [20, <><path d="M0 5h20" stroke={W} strokeWidth="2.2" strokeDasharray="7 3" /><path d="M0 9h20" stroke={M} strokeWidth="1.4" strokeDasharray="7 3" /><path d="M0 17h20" stroke={K} strokeWidth="4" /></>],
  mill: [28, <><g fill={W}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="14" cy="7.5" rx="2.8" ry="4.6" transform={`rotate(${r} 14 14)`} />)}</g><circle cx="14" cy="14" r="2.4" fill="#FFC45C" /><g fill={M}><circle cx="0" cy="0" r="3.4" /><circle cx="28" cy="0" r="3.4" /><circle cx="0" cy="28" r="3.4" /><circle cx="28" cy="28" r="3.4" /></g></>],
  digital: [20, <>{[[0, 0, W], [5, 5, M], [10, 0, K], [15, 10, W], [0, 10, M], [10, 15, W], [5, 15, K], [15, 5, M], [10, 10, '#FFC45C']].map(([x, y, f]) => <rect key={x + '-' + y} x={x} y={y} width="5" height="5" fill={f} />)}</>],
  weaving: [24, <><rect width="24" height="24" fill={K} /><g fill={W}>{[1, 5, 9].map((o) => <g key={o}><rect x="0" y={o} width="12" height="2.6" /><rect x="12" y={o + 12} width="12" height="2.6" /></g>)}</g><g fill="#FFC45C" opacity=".85">{[1, 5, 9].map((o) => <g key={o}><rect x={o + 12} y="0" width="2.6" height="12" /><rect x={o} y="12" width="2.6" height="12" /></g>)}</g></>],
  dyeing: [22, <><g fill="none" stroke={W} strokeWidth="1.8"><circle cx="6" cy="6" r="3.4" /><circle cx="17" cy="17" r="3.4" /></g><g fill={W}><circle cx="6" cy="6" r="1" /><circle cx="17" cy="17" r="1" /></g><g fill={M}><circle cx="17" cy="6" r="1.7" /><circle cx="6" cy="17" r="1.7" /></g></>],
  foil: [26, <><path d="M13 2l11 11-11 11L2 13z" fill="#FFE2A0" /><path d="M13 2v22L2 13z" fill={W} /><path d="M13 7l6 6-6 6-6-6z" fill={K} /></>],
  handwork: [30, <><circle cx="15" cy="15" r="5" fill={W} /><circle cx="15" cy="15" r="2.6" fill={K} /><g fill="#FFC45C">{[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <circle key={r} cx="15" cy="5" r="1.7" transform={`rotate(${r} 15 15)`} />)}</g><path d="M0 0l4 4M30 0l-4 4M0 30l4-4M30 30l-4-4" stroke={M} strokeWidth="2" /></>],
  yarn: [24, <><path d="M0 6c4-6 8-6 12 0s8 6 12 0" stroke={W} strokeWidth="3" {...line} strokeLinecap="butt" /><path d="M0 14c4-6 8-6 12 0s8 6 12 0" stroke={M} strokeWidth="3" fill="none" /><path d="M0 22c4-6 8-6 12 0s8 6 12 0" stroke="#FFC45C" strokeWidth="2" fill="none" /></>],
  cad: [28, <><path d="M0 0h28M0 14h28M0 0v28M14 0v28" stroke={M} strokeWidth="1" /><path d="M4 22C8 4 20 24 24 6" stroke={W} strokeWidth="2.2" fill="none" /><g fill="#FFC45C"><rect x="2" y="20" width="4.5" height="4.5" /><rect x="21.5" y="4" width="4.5" height="4.5" /></g></>],
  cutting: [26, <><path d="M0 13h26M13 0v26" stroke={M} strokeWidth="1.6" strokeDasharray="4 3" /><path d="M4 4l8 8M22 4l-8 8" stroke={W} strokeWidth="2.6" {...line} /><circle cx="6" cy="20" r="3" fill="none" stroke={W} strokeWidth="2" /><circle cx="20" cy="20" r="3" fill="none" stroke={W} strokeWidth="2" /></>],
  checking: [24, <><rect x="2" y="2" width="20" height="20" rx="3" fill={K} /><path d="M6 12.500l4 4 8-9" stroke={W} strokeWidth="2.8" {...line} /></>],
  press: [24, <><path d="M0 6h24M0 18h24" stroke={M} strokeWidth="5" /><path d="M0 12h24" stroke={W} strokeWidth="2" /></>],
  packing: [24, <><rect x="3" y="3" width="18" height="18" fill="none" stroke={W} strokeWidth="2.2" /><path d="M12 3v18M3 12h18" stroke="#FFC45C" strokeWidth="2.2" /></>],
  knitting: [16, <><path d="M0 2l8 8 8-8M0 10l8 8 8-8M0-6l8 8 8-8" stroke={W} strokeWidth="3.4" fill="none" /></>],
  washing: [24, <><circle cx="7" cy="8" r="4" fill="none" stroke={W} strokeWidth="2" /><circle cx="17" cy="15" r="5" fill="none" stroke={M} strokeWidth="2" /><circle cx="7" cy="19" r="2" fill={W} /></>],
  polish: [28, <><path d="M14 2v24M2 14h24" stroke="#FFE2A0" strokeWidth="2.4" {...line} /><path d="M7 7l14 14M21 7L7 21" stroke={M} strokeWidth="1.8" {...line} /></>],
  merch: [22, <><path d="M3 8l6-5h10v10l-6 5z" fill={M} /><circle cx="15" cy="7" r="1.800" fill="#FFC45C" /></>],
};
const PLAIN = [16, <path d="M0 8l8-8 8 8M0 16l8-8 8 8" stroke={M} strokeWidth="2.4" fill="none" />];

// Colours of the dyes used on Indian cloth: indigo, madder, turmeric, lac, leaf, iron.
const DYE = { mill: '#5B3FA8', embroidery: '#3340B8', stitching: '#1A6DA3', weaving: '#1E7F5C', digital: '#B02A6F', foil: '#966000', dyeing: '#0F7C86', handwork: '#C2412D', yarn: '#A9542A', cad: '#1B2A6B', cutting: '#0F6E8C', checking: '#3B7A2A', press: '#8A3FA0', packing: '#A8562A', knitting: '#A82C54', washing: '#1B6FB5', polish: '#8C5A00', merch: '#4A4FA3', maint: '#9A5200', move: '#1D5FBF', safe: '#2F6B3A', build: '#A3441F', food: '#A32C4E', office: '#4B4FA8', shop: '#7A3E9D', house: '#0F7070', other: '#4A5170' };
export const dye = (id) => DYE[id] || '#3A3F5F';

export default function Swatch({ sector, className = '' }) {
  const id = useId();
  if (sector.g) {
    const I = PIC[sector.icon] || BriefcaseBusiness;
    return <span className={`swatch pic ${className}`} style={{ '--c': dye(sector.g) }} aria-hidden="true"><I strokeWidth={1.9} /></span>;
  }
  const [size, art] = CLOTH[sector.id] || PLAIN;
  return (
    <span className={`swatch ${className}`} style={{ background: dye(sector.id) }} aria-hidden="true">
      <svg width="100%" height="100%"><defs><pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">{art}</pattern></defs><rect width="100%" height="100%" fill={`url(#${id})`} /></svg>
    </span>
  );
}
