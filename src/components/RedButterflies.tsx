import React, { useId } from 'react';
import { motion } from 'motion/react';

interface ButterflySpec {
  id: number;
  size: number;
  initialX: string;
  initialY: string;
  driftX: number[];
  driftY: number[];
  rotate: number[];
  duration: number;
  delay: number;
  slowFlap?: boolean;
}

const AMBIENT_BUTTERFLIES: ButterflySpec[] = [
  {
    id: 1,
    size: 34,
    initialX: '22%',
    initialY: '28%',
    driftX: [0, 38, -18, 24, 0],
    driftY: [0, -28, -10, 18, 0],
    rotate: [-18, -6, -26, -12, -18],
    duration: 13,
    delay: 0,
  },
  {
    id: 2,
    size: 30,
    initialX: '79%',
    initialY: '36%',
    driftX: [0, -34, 16, -22, 0],
    driftY: [0, -24, 16, -12, 0],
    rotate: [22, 10, 30, 16, 22],
    duration: 15,
    delay: 0.8,
    slowFlap: true,
  },
  {
    id: 3,
    size: 25,
    initialX: '31%',
    initialY: '86%',
    driftX: [0, 28, -14, 12, 0],
    driftY: [0, -34, -16, 8, 0],
    rotate: [16, 28, 8, 20, 16],
    duration: 12,
    delay: 0.4,
  },
  {
    id: 4,
    size: 17,
    initialX: '48%',
    initialY: '7%',
    driftX: [0, 22, -20, 10, 0],
    driftY: [0, 18, 30, 10, 0],
    rotate: [12, 24, 4, 18, 12],
    duration: 14,
    delay: 1.6,
  },
  {
    id: 5,
    size: 21,
    initialX: '54%',
    initialY: '52%',
    driftX: [0, -30, 24, -12, 0],
    driftY: [0, -22, 14, -10, 0],
    rotate: [-22, -10, -28, -16, -22],
    duration: 11,
    delay: 1.2,
  },
  {
    id: 6,
    size: 27,
    initialX: '75%',
    initialY: '74%',
    driftX: [0, -26, 18, -10, 0],
    driftY: [0, -26, -8, 14, 0],
    rotate: [-15, -26, -8, -18, -15],
    duration: 16,
    delay: 0.6,
    slowFlap: true,
  },
  {
    id: 7,
    size: 16,
    initialX: '11%',
    initialY: '60%',
    driftX: [0, 24, 36, 12, 0],
    driftY: [0, -18, 8, -10, 0],
    rotate: [28, 18, 34, 22, 28],
    duration: 14,
    delay: 2.0,
  },
  {
    id: 8,
    size: 23,
    initialX: '15%',
    initialY: '16%',
    driftX: [0, 32, 14, -10, 0],
    driftY: [0, 20, -12, 8, 0],
    rotate: [20, 32, 12, 24, 20],
    duration: 13.5,
    delay: 1.1,
  },
  {
    id: 9,
    size: 19,
    initialX: '86%',
    initialY: '18%',
    driftX: [0, -28, -12, 10, 0],
    driftY: [0, 22, 8, -10, 0],
    rotate: [-24, -12, -30, -18, -24],
    duration: 12.5,
    delay: 1.9,
  },
  {
    id: 10,
    size: 28,
    initialX: '64%',
    initialY: '90%',
    driftX: [0, -24, 18, -8, 0],
    driftY: [0, -36, -18, -6, 0],
    rotate: [-14, -24, -6, -18, -14],
    duration: 15.5,
    delay: 0.3,
  },
];

export const CrimsonMonarchSvg: React.FC<{ size: number; slow?: boolean }> = ({
  size,
  slow,
}) => {
  const uid = useId().replace(/:/g, '');
  const gradL = `crimsonWingL_${uid}`;
  const gradR = `crimsonWingR_${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-[0_4px_6px_rgba(36,8,11,0.28)] ${
        slow ? 'animate-wing-flap-slow' : 'animate-wing-flap'
      }`}
    >
      {/* Left Forewing & Hindwing */}
      <path
        d="M31 30 C24 14 8 8 4 17 C1 24 9 33 20 35 C11 38 8 47 14 52 C20 56 28 48 31 37 Z"
        fill={`url(#${gradL})`}
        stroke="#1E0709"
        strokeWidth="1.6"
      />
      <path
        d="M30 31 L10 19 M29 33 L8 26 M29 36 L15 47 M25 26 L14 14"
        stroke="#1E0709"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.78"
      />
      <circle cx="6.5" cy="18" r="1" fill="#FFF5EE" opacity="0.85" />
      <circle cx="6" cy="22.5" r="0.9" fill="#FFF5EE" opacity="0.85" />
      <circle cx="13" cy="49" r="0.9" fill="#FFF5EE" opacity="0.85" />

      {/* Right Forewing & Hindwing */}
      <path
        d="M33 30 C40 14 56 8 60 17 C63 24 55 33 44 35 C53 38 56 47 50 52 C44 56 36 48 33 37 Z"
        fill={`url(#${gradR})`}
        stroke="#1E0709"
        strokeWidth="1.6"
      />
      <path
        d="M34 31 L54 19 M35 33 L56 26 M35 36 L49 47 M39 26 L50 14"
        stroke="#1E0709"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.78"
      />
      <circle cx="57.5" cy="18" r="1" fill="#FFF5EE" opacity="0.85" />
      <circle cx="58" cy="22.5" r="0.9" fill="#FFF5EE" opacity="0.85" />
      <circle cx="51" cy="49" r="0.9" fill="#FFF5EE" opacity="0.85" />

      {/* Body & Antennae */}
      <ellipse cx="32" cy="34" rx="2.1" ry="9.5" fill="#1A0608" />
      <path
        d="M31.2 25 C29 20 26 18 24 18 M32.8 25 C35 20 38 18 40 18"
        stroke="#1A0608"
        strokeWidth="1"
        strokeLinecap="round"
      />

      <defs>
        <radialGradient id={gradL} cx="70%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#FF3B1F" />
          <stop offset="58%" stopColor="#D91E18" />
          <stop offset="100%" stopColor="#7A0B10" />
        </radialGradient>
        <radialGradient id={gradR} cx="30%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#FF3B1F" />
          <stop offset="58%" stopColor="#D91E18" />
          <stop offset="100%" stopColor="#7A0B10" />
        </radialGradient>
      </defs>
    </svg>
  );
};

export const RedButterflies: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden select-none"
    >
      {AMBIENT_BUTTERFLIES.map((b) => (
        <motion.div
          key={b.id}
          style={{ left: b.initialX, top: b.initialY }}
          animate={{
            x: b.driftX,
            y: b.driftY,
            rotate: b.rotate,
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute"
        >
          <CrimsonMonarchSvg size={b.size} slow={b.slowFlap} />
        </motion.div>
      ))}
    </div>
  );
};

const VELVET_PETALS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 17) % 84)}%`,
  size: 11 + (i % 4) * 3,
  duration: 13 + (i % 5) * 2.4,
  delay: (i * 1.15) % 9,
  sway: ((i % 2 === 0 ? 1 : -1) * (24 + (i % 3) * 14)),
}));

/**
 * Softly drifting crimson velvet rose petals & subtle golden dust motes across the page
 * so open vertical spaces always feel romantic and alive.
 */
export const FallingVelvetPetals: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-10 overflow-hidden select-none"
    >
      {VELVET_PETALS.map((p) => (
        <motion.svg
          key={p.id}
          width={p.size}
          height={p.size * 1.25}
          viewBox="0 0 24 30"
          style={{ left: p.left, top: '-5%' }}
          animate={{
            y: ['0vh', '108vh'],
            x: [0, p.sway, -p.sway * 0.6, p.sway * 0.4],
            rotate: [0, 120, 240, 360],
            opacity: [0, 0.55, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute"
        >
          <path
            d="M12 2 C19 6 23 15 18 24 C14 29 8 28 5 23 C1 15 5 6 12 2 Z"
            fill="#8E161E"
            fillOpacity="0.65"
          />
          <path
            d="M12 5 C14 12 13 20 10 25"
            stroke="#5A0B10"
            strokeWidth="0.8"
            strokeOpacity="0.45"
            fill="none"
          />
        </motion.svg>
      ))}
    </div>
  );
};

interface CardFlightSpec {
  id: number;
  size: number;
  left: string;
  top: string;
  xPath: number[];
  yPath: number[];
  rotPath: number[];
  delay: number;
  duration: number;
  perch?: boolean;
}

const CARD_BURST_PRESETS: Record<'left' | 'right' | 'center', CardFlightSpec[]> = {
  left: [
    {
      id: 1,
      size: 30,
      left: '8%',
      top: '78%',
      xPath: [-30, 45, 115, 185],
      yPath: [28, -22, -68, -115],
      rotPath: [28, 18, 32, 24],
      delay: 0.05,
      duration: 3.4,
    },
    {
      id: 2,
      size: 22,
      left: '26%',
      top: '85%',
      xPath: [-15, 35, 80, 130],
      yPath: [24, -30, -76, -125],
      rotPath: [18, 28, 14, 22],
      delay: 0.22,
      duration: 3.8,
    },
    {
      id: 3,
      size: 26,
      left: '74%',
      top: '68%',
      xPath: [20, -25, 18, 12],
      yPath: [36, -12, -38, -32],
      rotPath: [-22, -8, -18, -16],
      delay: 0.15,
      duration: 2.6,
      perch: true,
    },
    {
      id: 4,
      size: 18,
      left: '58%',
      top: '88%',
      xPath: [10, -35, -75, -110],
      yPath: [20, -26, -72, -120],
      rotPath: [-24, -14, -30, -20],
      delay: 0.35,
      duration: 3.5,
    },
    {
      id: 5,
      size: 24,
      left: '88%',
      top: '40%',
      xPath: [36, -24, -76, -135],
      yPath: [18, -18, -54, -96],
      rotPath: [-28, -18, -34, -24],
      delay: 0.28,
      duration: 3.6,
    },
  ],
  right: [
    {
      id: 1,
      size: 30,
      left: '86%',
      top: '76%',
      xPath: [30, -48, -118, -188],
      yPath: [28, -24, -70, -118],
      rotPath: [-28, -16, -32, -22],
      delay: 0.08,
      duration: 3.5,
    },
    {
      id: 2,
      size: 22,
      left: '66%',
      top: '86%',
      xPath: [16, -34, -84, -132],
      yPath: [22, -32, -78, -126],
      rotPath: [-18, -28, -14, -22],
      delay: 0.24,
      duration: 3.7,
    },
    {
      id: 3,
      size: 26,
      left: '18%',
      top: '64%',
      xPath: [-24, 22, -12, -8],
      yPath: [34, -10, -34, -28],
      rotPath: [22, 10, 18, 15],
      delay: 0.16,
      duration: 2.6,
      perch: true,
    },
    {
      id: 4,
      size: 19,
      left: '38%',
      top: '88%',
      xPath: [-12, 36, 78, 118],
      yPath: [22, -28, -74, -122],
      rotPath: [24, 14, 30, 20],
      delay: 0.36,
      duration: 3.6,
    },
    {
      id: 5,
      size: 24,
      left: '10%',
      top: '42%',
      xPath: [-34, 28, 82, 140],
      yPath: [16, -20, -56, -98],
      rotPath: [28, 18, 34, 24],
      delay: 0.3,
      duration: 3.5,
    },
  ],
  center: [
    {
      id: 1,
      size: 32,
      left: '18%',
      top: '72%',
      xPath: [-28, 36, 95, 150],
      yPath: [30, -22, -72, -130],
      rotPath: [26, 14, 28, 20],
      delay: 0.05,
      duration: 3.6,
    },
    {
      id: 2,
      size: 28,
      left: '78%',
      top: '74%',
      xPath: [28, -36, -92, -148],
      yPath: [30, -24, -74, -132],
      rotPath: [-26, -14, -28, -20],
      delay: 0.14,
      duration: 3.7,
    },
    {
      id: 3,
      size: 20,
      left: '46%',
      top: '86%',
      xPath: [0, -28, 22, -14],
      yPath: [26, -34, -88, -145],
      rotPath: [-12, 18, -16, 10],
      delay: 0.25,
      duration: 3.9,
    },
    {
      id: 4,
      size: 25,
      left: '12%',
      top: '28%',
      xPath: [-26, 16, 8, 12],
      yPath: [24, -8, -22, -18],
      rotPath: [24, 14, 20, 18],
      delay: 0.18,
      duration: 2.5,
      perch: true,
    },
    {
      id: 5,
      size: 22,
      left: '85%',
      top: '24%',
      xPath: [26, -18, -10, -14],
      yPath: [24, -10, -24, -20],
      rotPath: [-22, -12, -18, -16],
      delay: 0.32,
      duration: 2.7,
      perch: true,
    },
    {
      id: 6,
      size: 17,
      left: '62%',
      top: '82%',
      xPath: [12, 46, 88, 128],
      yPath: [22, -28, -76, -128],
      rotPath: [22, 32, 18, 26],
      delay: 0.4,
      duration: 3.5,
    },
  ],
};

/**
 * Triggers a graceful burst of fluttering crimson monarch butterflies whenever
 * a card scrolls into view (with 1–2 butterflies gently perching near the card edges).
 */
export const CardButterflyBurst: React.FC<{
  variant?: 'left' | 'right' | 'center';
}> = ({ variant = 'center' }) => {
  const flights = CARD_BURST_PRESETS[variant];

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-30 overflow-visible select-none"
    >
      {flights.map((f) => (
        <motion.div
          key={f.id}
          style={{ left: f.left, top: f.top }}
          initial={{
            opacity: 0,
            x: f.xPath[0],
            y: f.yPath[0],
            rotate: f.rotPath[0],
            scale: 0.65,
          }}
          whileInView={{
            opacity: f.perch ? [0, 1, 0.95, 0.92] : [0, 1, 0.95, 0],
            x: f.xPath,
            y: f.yPath,
            rotate: f.rotPath,
            scale: f.perch ? [0.65, 1.05, 1, 0.96] : [0.65, 1.08, 1, 0.82],
          }}
          viewport={{ once: false, amount: 0.22 }}
          transition={{
            duration: f.duration,
            delay: f.delay,
            ease: 'easeOut',
          }}
          className="absolute"
        >
          <CrimsonMonarchSvg size={f.size} slow={f.perch} />
        </motion.div>
      ))}
    </div>
  );
};

/**
 * Celebratory outward flutter of crimson butterflies when the Scratch Scroll is revealed.
 */
export const ScratchButterflyBurst: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;

  const burst = [
    { id: 1, size: 28, dx: -125, dy: -115, rot: -32, delay: 0 },
    { id: 2, size: 30, dx: 130, dy: -110, rot: 30, delay: 0.08 },
    { id: 3, size: 22, dx: -155, dy: -35, rot: -48, delay: 0.14 },
    { id: 4, size: 24, dx: 158, dy: -30, rot: 46, delay: 0.18 },
    { id: 5, size: 20, dx: -75, dy: -155, rot: -16, delay: 0.1 },
    { id: 6, size: 22, dx: 82, dy: -150, rot: 18, delay: 0.22 },
    { id: 7, size: 18, dx: -110, dy: 55, rot: -64, delay: 0.26 },
    { id: 8, size: 19, dx: 115, dy: 50, rot: 62, delay: 0.3 },
  ];

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center pointer-events-none z-40 overflow-visible"
    >
      {burst.map((b) => (
        <motion.div
          key={b.id}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.4, rotate: 0 }}
          animate={{
            opacity: [0, 1, 0.95, 0],
            x: [0, b.dx * 0.55, b.dx],
            y: [0, b.dy * 0.55, b.dy],
            scale: [0.4, 1.1, 0.85],
            rotate: b.rot,
          }}
          transition={{ duration: 2.8, delay: b.delay, ease: 'easeOut' }}
          className="absolute"
        >
          <CrimsonMonarchSvg size={b.size} />
        </motion.div>
      ))}
    </div>
  );
};
