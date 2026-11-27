import React from 'react';

interface DetailedMandalaProps {
  className?: string;
  withFlowers?: boolean;
}

const DetailedMandala: React.FC<DetailedMandalaProps> = ({
  className = '',
  withFlowers = true,
}) => {
  const outerPetals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerLotus = Array.from({ length: 10 }, (_, i) => i * 36);
  const starPoints = Array.from({ length: 10 }, (_, i) => {
    const outerAngle = (i * 36 - 90) * (Math.PI / 180);
    const innerAngle = ((i * 36 + 18) - 90) * (Math.PI / 180);
    const ox = Math.cos(outerAngle) * 46;
    const oy = Math.sin(outerAngle) * 46;
    const ix = Math.cos(innerAngle) * 24;
    const iy = Math.sin(innerAngle) * 24;
    return `${ox.toFixed(1)},${oy.toFixed(1)} ${ix.toFixed(1)},${iy.toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      viewBox="-180 -180 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Back Alternating Pointed Lotus Petals */}
      {outerPetals.map((angle) => (
        <g key={`back-${angle}`} transform={`rotate(${angle + 15})`}>
          <path
            d="M0 -168 C22 -144 30 -116 0 -86 C-30 -116 -22 -144 0 -168 Z"
            fill="#FBF4DE"
            stroke="#C3A370"
            strokeWidth="2.2"
          />
          <path
            d="M0 -156 C16 -136 22 -114 0 -92 C-22 -114 -16 -136 0 -156 Z"
            fill="none"
            stroke="#C3A370"
            strokeWidth="1.2"
          />
        </g>
      ))}

      {/* Front Detailed Pointed Petals with Dotted Arcs & Tri-Dot Stamen */}
      {outerPetals.map((angle) => (
        <g key={`front-${angle}`} transform={`rotate(${angle})`}>
          <path
            d="M0 -174 C24 -148 34 -116 0 -82 C-34 -116 -24 -148 0 -174 Z"
            fill="#FCF6E3"
            stroke="#BD9A63"
            strokeWidth="2.4"
          />
          {/* Inner solid contour */}
          <path
            d="M0 -162 C18 -140 26 -114 0 -88 C-26 -114 -18 -140 0 -162 Z"
            fill="none"
            stroke="#C7A977"
            strokeWidth="1.3"
          />
          {/* Inner dotted arch matching reference */}
          <path
            d="M0 -146 C12 -130 16 -112 0 -94 C-16 -112 -12 -130 0 -146 Z"
            fill="none"
            stroke="#B69155"
            strokeWidth="1.4"
            strokeDasharray="2 4"
            strokeLinecap="round"
          />
          {/* Tri-dot botanical stamen inside each petal */}
          <line x1="0" y1="-95" x2="0" y2="-134" stroke="#B69155" strokeWidth="1.4" />
          <path
            d="M0 -114 Q-7 -120 -11 -124 M0 -114 Q7 -120 11 -124"
            stroke="#B69155"
            strokeWidth="1.2"
            fill="none"
          />
          <circle cx="0" cy="-137" r="3" fill="#B69155" />
          <circle cx="-11.5" cy="-125" r="2.3" fill="#B69155" />
          <circle cx="11.5" cy="-125" r="2.3" fill="#B69155" />
        </g>
      ))}

      {/* Golden Sand Scalloped Mid Band */}
      <circle cx="0" cy="0" r="88" fill="#D5BA8C" stroke="#B8945A" strokeWidth="1.8" />
      {outerPetals.map((angle) => (
        <g key={`drop-${angle}`} transform={`rotate(${angle})`}>
          <ellipse cx="0" cy="-76" rx="4.5" ry="9" fill="#FCF6E3" opacity="0.92" />
          <circle cx="13" cy="-76" r="2.4" fill="#FCF6E3" opacity="0.85" />
        </g>
      ))}

      {/* Cream Inner 10-Petal Lotus Halo */}
      {innerLotus.map((angle) => (
        <g key={`lotus-${angle}`} transform={`rotate(${angle})`}>
          <path
            d="M0 -64 C14 -54 16 -34 0 -18 C-16 -34 -14 -54 0 -64 Z"
            fill="#FCF6E3"
            stroke="#C7A977"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Golden 10-Point Starburst Center */}
      <polygon points={starPoints} fill="#CFAF7B" />
      <circle cx="0" cy="0" r="14" fill="#E3CBA0" opacity="0.7" />

      {/* Accent Floral Blossoms & Petals matching reference */}
      {withFlowers && (
        <g opacity="0.88">
          {/* Warm Rose Blossom */}
          <g transform="translate(88, 22)">
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <ellipse
                key={a}
                cx="0"
                cy="-11"
                rx="5.5"
                ry="9"
                fill="#DE7392"
                transform={`rotate(${a})`}
              />
            ))}
            <circle cx="0" cy="0" r="5" fill="#F4A842" />
          </g>
          {/* Deep Terracotta Rose */}
          <g transform="translate(48, 72)">
            <circle cx="0" cy="0" r="16" fill="#C4453B" />
            <circle cx="5" cy="4" r="9" fill="#D85C4B" />
            <circle cx="6" cy="5" r="5.5" fill="none" stroke="#F4A842" strokeWidth="1.8" />
          </g>
          {/* Floating Warm Petals */}
          <ellipse cx="42" cy="24" rx="6" ry="11" fill="#F29F38" transform="rotate(55 42 24)" />
          <ellipse cx="52" cy="46" rx="5.5" ry="12" fill="#C4453B" transform="rotate(-65 52 46)" />
          <ellipse cx="78" cy="56" rx="6" ry="11" fill="#E8B878" transform="rotate(-25 78 56)" />
          <ellipse cx="14" cy="84" rx="5" ry="10" fill="#C4453B" transform="rotate(-70 14 84)" />
          <ellipse cx="82" cy="-22" rx="5.5" ry="10" fill="#E47A96" transform="rotate(30 82 -22)" />
        </g>
      )}
    </svg>
  );
};

export const MandalaBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Top-Left Large Rotating Mandala */}
      <div className="absolute -top-28 -left-28 sm:-top-36 sm:-left-36 w-[320px] sm:w-[460px] md:w-[540px] opacity-40 sm:opacity-45 animate-mandala-slow">
        <DetailedMandala withFlowers />
      </div>

      {/* Top-Right Large Counter-Rotating Mandala */}
      <div className="absolute -top-24 -right-32 sm:-top-32 sm:-right-40 w-[300px] sm:w-[440px] md:w-[520px] opacity-35 sm:opacity-42 animate-mandala-reverse">
        <DetailedMandala withFlowers />
      </div>

      {/* Mid-Left Side Mandala */}
      <div className="absolute top-[38%] -left-36 sm:-left-44 w-[280px] sm:w-[400px] md:w-[460px] opacity-30 sm:opacity-38 animate-mandala-reverse">
        <DetailedMandala withFlowers={false} />
      </div>

      {/* Mid-Right Side Mandala */}
      <div className="absolute top-[42%] -right-36 sm:-right-44 w-[280px] sm:w-[400px] md:w-[460px] opacity-30 sm:opacity-38 animate-mandala-slow">
        <DetailedMandala withFlowers={false} />
      </div>

      {/* Bottom-Left Corner Mandala */}
      <div className="absolute -bottom-32 -left-28 sm:-bottom-40 sm:-left-36 w-[310px] sm:w-[450px] md:w-[520px] opacity-35 sm:opacity-42 animate-mandala-slow">
        <DetailedMandala withFlowers />
      </div>

      {/* Bottom-Right Corner Mandala */}
      <div className="absolute -bottom-28 -right-28 sm:-bottom-36 sm:-right-36 w-[320px] sm:w-[460px] md:w-[540px] opacity-40 sm:opacity-45 animate-mandala-reverse">
        <DetailedMandala withFlowers />
      </div>
    </div>
  );
};
