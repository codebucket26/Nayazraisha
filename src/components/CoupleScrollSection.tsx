import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { weddingData } from '../data/weddingData';
import { BotanicalDivider } from './BotanicalArtwork';

const OrnateMandala: React.FC<{ id: string }> = ({ id }) => {
  const outerPetals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <g id={id}>
      {/* Outer scalloped lotus petals */}
      {outerPetals.map((angle) => (
        <g key={`o-${angle}`} transform={`rotate(${angle})`}>
          <path
            d="M0 -88 C10 -78 14 -64 0 -52 C-14 -64 -10 -78 0 -88 Z"
            fill="#F9F1DF"
            stroke="#C7AE82"
            strokeWidth="1.2"
          />
          <path
            d="M0 -80 C6 -72 8 -62 0 -55 C-8 -62 -6 -72 0 -80 Z"
            fill="none"
            stroke="#B69458"
            strokeWidth="0.9"
            opacity="0.8"
          />
          <circle cx="0" cy="-70" r="1.8" fill="#C9A25B" />
        </g>
      ))}

      {/* Concentric ornamental rings */}
      <circle cx="0" cy="0" r="56" fill="#FBF5E8" stroke="#C7AE82" strokeWidth="1.3" />
      <circle
        cx="0"
        cy="0"
        r="49"
        fill="none"
        stroke="#C7AE82"
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      {/* Mid lotus layer */}
      {innerPetals.map((angle) => (
        <g key={`i-${angle}`} transform={`rotate(${angle})`}>
          <path
            d="M0 -46 C9 -36 10 -22 0 -14 C-10 -22 -9 -36 0 -46 Z"
            fill="#EAD9B8"
            stroke="#B69458"
            strokeWidth="0.9"
            opacity="0.85"
          />
          <path
            d="M0 -39 C5 -32 5 -22 0 -17 C-5 -22 -5 -32 0 -39 Z"
            fill="#FBF5E8"
            opacity="0.7"
          />
        </g>
      ))}

      {/* Inner starburst center */}
      <circle cx="0" cy="0" r="18" fill="#D4BA8B" opacity="0.85" />
      <circle cx="0" cy="0" r="10" fill="#FBF5E8" stroke="#B69458" strokeWidth="1" />
      <circle cx="0" cy="0" r="4" fill="#B69458" />
    </g>
  );
};

interface FlowerProps {
  cx: number;
  cy: number;
  r: number;
  color: string;
  center?: string;
  petals?: number;
}

const GarlandFlower: React.FC<FlowerProps> = ({
  cx,
  cy,
  r,
  color,
  center = '#F8D477',
  petals = 8,
}) => {
  const angles = Array.from({ length: petals }, (_, i) => (360 / petals) * i);
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {angles.map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy={-r * 0.65}
          rx={r * 0.42}
          ry={r * 0.62}
          fill={color}
          opacity="0.95"
          transform={`rotate(${a})`}
        />
      ))}
      <circle cx="0" cy="0" r={r * 0.36} fill={center} />
    </g>
  );
};

const GroomIllustration: React.FC = () => (
  <g id="groom-figure">
    {/* Shoes */}
    <path d="M198 378 C196 385 204 391 224 392 C233 392 238 389 235 385 C227 383 220 380 214 375 Z" fill="#4B2020" />
    <path d="M225 373 C224 380 232 385 251 386 C260 386 264 383 261 379 C253 377 246 374 240 369 Z" fill="#5A2828" />

    {/* Cream Churidar Trousers */}
    <path d="M200 315 L224 315 L220 380 L201 380 Z" fill="#EFE4C4" />
    <path d="M223 315 L247 315 L244 375 L225 375 Z" fill="#E4D6B0" />
    {/* Subtle trouser folds */}
    <path d="M204 358 Q211 360 218 358 M203 367 Q211 370 218 367" stroke="#D1C094" strokeWidth="1.2" fill="none" />
    <path d="M228 354 Q236 356 243 354 M227 363 Q236 365 243 363" stroke="#C5B283" strokeWidth="1.2" fill="none" />

    {/* Maroon Sherwani Coat */}
    <path
      d="M194 176 C206 169 224 168 238 178 L254 196 C258 208 256 232 252 252 L255 322 C237 327 207 327 184 318 L190 250 C186 226 184 196 194 176 Z"
      fill="#4D1518"
    />
    {/* Sherwani Front Highlight Panel */}
    <path
      d="M226 175 L238 179 L253 200 L250 321 L230 323 Z"
      fill="#5D1B1F"
      opacity="0.7"
    />
    {/* Bandhgala Collar */}
    <path d="M214 166 L236 174 L232 183 L210 175 Z" fill="#3D0F12" />
    <path d="M215 167 L235 174" stroke="#E5C88B" strokeWidth="1.3" />

    {/* Gold Sherwani Buttons */}
    {[192, 204, 216, 228, 240].map((y, idx) => (
      <circle key={y} cx={239 + idx * 0.4} cy={y} r="1.9" fill="#E8C988" />
    ))}

    {/* Groom Arm reaching gently toward Bride */}
    <path
      d="M196 188 C186 208 184 234 196 246 L246 254 C252 254 256 248 253 243 L214 231 L212 198 Z"
      fill="#3F1013"
    />
    {/* Gold Cuff Buttons */}
    <circle cx="241" cy="249" r="1.4" fill="#E8C988" />
    <circle cx="246" cy="250" r="1.4" fill="#E8C988" />

    {/* Groom Hand */}
    <path
      d="M250 242 C258 242 266 244 270 248 C272 251 267 254 259 253 L249 251 Z"
      fill="#DCA082"
    />

    {/* Neck & Head (clean minimal silhouette style matching reference) */}
    <path d="M216 154 L231 158 L229 174 L214 168 Z" fill="#D59576" />
    <path
      d="M222 128 C236 126 247 136 247 151 C247 162 241 171 232 172 C223 172 217 164 216 154 C215 142 216 130 222 128 Z"
      fill="#DF9F80"
    />
    {/* Groom Hair */}
    <path
      d="M212 146 C210 132 216 120 230 119 C241 118 250 124 251 132 C244 130 237 132 232 137 C228 142 226 150 222 154 C219 156 215 154 214 149 Z"
      fill="#231D1C"
    />
    {/* Ear */}
    <ellipse cx="222" cy="148" rx="3.2" ry="4.8" fill="#D69475" />
  </g>
);

const BrideIllustration: React.FC = () => (
  <g id="bride-figure">
    {/* Flowing Crimson Lehenga Skirt */}
    <path
      d="M306 254 L344 254 C368 296 404 342 436 376 C410 388 380 389 354 395 C322 396 290 392 260 382 C276 344 294 298 306 254 Z"
      fill="#6D181E"
    />
    {/* Deep Pleat Shadows */}
    <path d="M318 255 L292 388 L308 391 L326 256 Z" fill="#541015" opacity="0.7" />
    <path d="M332 255 L344 394 L362 392 L340 255 Z" fill="#541015" opacity="0.65" />
    <path d="M342 256 L392 386 L410 381 L347 255 Z" fill="#541015" opacity="0.6" />
    {/* Gold Embroidered Hemline */}
    <path
      d="M262 377 C292 388 324 391 356 389 C382 384 408 382 433 372"
      fill="none"
      stroke="#E8C988"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M264 381 C293 392 325 395 357 393 C383 388 409 386 435 376"
      fill="none"
      stroke="#B8883C"
      strokeWidth="1"
      opacity="0.7"
    />

    {/* Midriff */}
    <path d="M311 238 L341 238 L343 255 L308 255 Z" fill="#E3A789" />
    {/* Waistband Gold Trim */}
    <path d="M307 253 L344 253" stroke="#E8C988" strokeWidth="2.2" />

    {/* Blouse / Choli */}
    <path
      d="M314 198 C324 194 338 195 347 202 L344 240 L310 240 Z"
      fill="#7A1D23"
    />
    <path d="M310 239 L344 239" stroke="#E8C988" strokeWidth="1.6" />

    {/* Bride Right Arm reaching gently to Groom's hand */}
    <path
      d="M314 205 C305 224 295 240 278 245 L263 245 C258 246 258 251 264 252 L284 253 C301 251 312 238 320 218 Z"
      fill="#E3A789"
    />
    {/* Bangles on reaching arm */}
    <path d="M279 245 L281 253 M283 244 L285 253 M287 244 L289 252" stroke="#7A1D23" strokeWidth="1.8" />
    <path d="M281 245 L283 253 M285 244 L287 252" stroke="#E8C988" strokeWidth="1.1" />

    {/* Flowing Draped Dupatta across shoulder and front */}
    <path
      d="M324 197 C312 222 308 250 301 265 C284 268 272 258 260 250 C252 276 246 306 242 332 C264 344 290 353 316 356 C322 316 326 276 330 244 L326 198 Z"
      fill="#8B2027"
    />
    {/* Dupatta Inner Fold Shadows */}
    <path
      d="M261 252 C268 286 278 318 308 352"
      fill="none"
      stroke="#5C1217"
      strokeWidth="2"
      opacity="0.5"
    />
    <path
      d="M276 263 C284 292 294 320 314 346"
      fill="none"
      stroke="#5C1217"
      strokeWidth="1.5"
      opacity="0.45"
    />
    {/* Gold Dupatta Border */}
    <path
      d="M260 250 C252 276 246 306 242 332 C264 344 290 353 316 356 C322 316 326 276 330 244"
      fill="none"
      stroke="#E8C988"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    {/* Dupatta Vertical Sash */}
    <path d="M331 254 L323 356" stroke="#E8C988" strokeWidth="2" />

    {/* Bride Left Arm hanging gracefully with Kaleere */}
    <path
      d="M346 204 C354 224 356 248 350 278 C349 286 344 292 341 290 C338 286 340 278 342 270 C344 248 342 228 338 214 Z"
      fill="#E3A789"
    />
    {/* Bangles on Left Wrist */}
    <path d="M341 268 L351 270 M340 272 L350 274 M339 276 L349 278" stroke="#7A1D23" strokeWidth="1.9" />
    <path d="M340 270 L350 272 M339 274 L349 276" stroke="#E8C988" strokeWidth="1.1" />
    {/* Delicate Gold Kaleere Tassels */}
    <g stroke="#E8C988" strokeWidth="1" fill="#F2D79B">
      <line x1="343" y1="286" x2="338" y2="300" />
      <line x1="345" y1="286" x2="345" y2="303" />
      <line x1="347" y1="286" x2="352" y2="300" />
      <polygon points="338,298 334,306 342,306" />
      <polygon points="345,301 341,309 349,309" />
      <polygon points="352,298 348,306 356,306" />
    </g>

    {/* Neck & Gold Choker Necklace */}
    <path d="M324 176 L337 174 L340 198 L320 198 Z" fill="#DDA081" />
    <path d="M322 195 Q331 202 340 195" fill="none" stroke="#E8C988" strokeWidth="3.2" strokeLinecap="round" />

    {/* Bride Head */}
    <path
      d="M323 148 C312 150 307 161 309 174 C310 184 316 190 325 189 C334 188 339 180 339 169 C339 156 333 147 323 148 Z"
      fill="#E3A789"
    />
    {/* Hair & Low Bridal Bun */}
    <path
      d="M312 156 C313 144 326 140 336 146 C344 152 346 164 342 174 C337 169 334 162 329 157 C324 154 318 154 312 156 Z"
      fill="#231D1C"
    />
    <circle cx="345" cy="171" r="10.5" fill="#231D1C" />
    {/* Delicate Gold Maang Tikka & Earring */}
    <path d="M313 156 Q321 151 330 155" fill="none" stroke="#E8C988" strokeWidth="1.2" />
    <circle cx="313" cy="156" r="1.6" fill="#E8C988" />
    <circle cx="332" cy="174" r="2.2" fill="#E8C988" />
  </g>
);

export const CoupleScrollSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });

  const groomX = useTransform(scrollYProgress, [0.08, 0.78], [-115, 0]);
  const brideX = useTransform(scrollYProgress, [0.08, 0.78], [115, 0]);
  const coupleOpacity = useTransform(scrollYProgress, [0.08, 0.32, 0.78], [0.15, 0.9, 1]);
  const heartScale = useTransform(scrollYProgress, [0.1, 0.78], [0.76, 1]);
  const heartOpacity = useTransform(scrollYProgress, [0.1, 0.4, 0.78], [0.15, 0.85, 1]);
  const leftMandalaRotate = useTransform(scrollYProgress, [0, 1], [-36, 18]);
  const rightMandalaRotate = useTransform(scrollYProgress, [0, 1], [36, -18]);
  const floorOpacity = useTransform(scrollYProgress, [0.12, 0.55], [0.35, 1]);

  const heartFlowers: FlowerProps[] = [
    // Upper dip between mandalas
    { cx: 256, cy: 108, r: 10, color: '#E85347', center: '#F7D065' },
    { cx: 280, cy: 97, r: 9, color: '#C6384B', center: '#F7D065', petals: 6 },
    { cx: 306, cy: 96, r: 12, color: '#DC4641', center: '#F7D065' },
    { cx: 336, cy: 100, r: 13, color: '#F59A23', center: '#E07A18', petals: 10 },
    // Left curve down
    { cx: 224, cy: 112, r: 13, color: '#F49622', center: '#D97214', petals: 10 },
    { cx: 196, cy: 132, r: 11, color: '#EC7693', center: '#F7D065', petals: 6 },
    { cx: 170, cy: 162, r: 12, color: '#DF4843', center: '#F7D065' },
    { cx: 152, cy: 200, r: 11, color: '#F29A27', center: '#D47314', petals: 10 },
    { cx: 147, cy: 242, r: 13, color: '#F5A029', center: '#D47314', petals: 10 },
    { cx: 154, cy: 286, r: 12, color: '#DF4E4B', center: '#F7D065' },
    { cx: 172, cy: 326, r: 11, color: '#EE7B98', center: '#F7D065', petals: 6 },
    { cx: 204, cy: 356, r: 10, color: '#F29B26', center: '#D47314' },
    // Right curve down
    { cx: 374, cy: 116, r: 11, color: '#EC7693', center: '#F7D065', petals: 6 },
    { cx: 406, cy: 146, r: 13, color: '#DF4843', center: '#F7D065' },
    { cx: 432, cy: 184, r: 12, color: '#F59A23', center: '#D47314', petals: 10 },
    { cx: 446, cy: 226, r: 11, color: '#EE7B98', center: '#F7D065', petals: 6 },
    { cx: 444, cy: 268, r: 13, color: '#F59D28', center: '#D47314', petals: 10 },
    { cx: 428, cy: 308, r: 12, color: '#DF4E4B', center: '#F7D065' },
    { cx: 402, cy: 344, r: 11, color: '#F49622', center: '#D47314', petals: 10 },
    { cx: 372, cy: 368, r: 10, color: '#EC7693', center: '#F7D065', petals: 6 },
  ];

  return (
    <section
      id="couple-showcase"
      ref={sectionRef}
      className="relative z-20 min-h-[125vh] sm:min-h-[135vh] py-10 sm:py-16 px-4"
    >
      <div className="sticky top-6 sm:top-10 max-w-3xl mx-auto min-h-[80svh] flex items-center">
        <div className="relative w-full min-h-[76svh] sm:min-h-[80svh] rounded-3xl sm:rounded-[2.5rem] bg-[#FFFDF8] border border-[#A67C37]/45 shadow-[0_22px_60px_-20px_rgba(13,31,22,0.2)] overflow-hidden flex flex-col justify-between">
          {/* Header Label */}
          <div className="pt-10 sm:pt-14 pb-4 px-6 text-center space-y-2 relative z-10">
            <p className="font-ui text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-[#1D3B2B]">
              Two Hearts, One Journey
            </p>
            <h3 className="font-script-botanical text-4xl sm:text-6xl text-[#0D1F16] leading-tight">
              {weddingData.couple.groomShort} &amp; {weddingData.couple.brideShort}
            </h3>
            <BotanicalDivider className="pt-1" />
          </div>

          {/* Scroll-Animated Couple Artwork Stage */}
          <div className="relative w-full">
            <svg
              viewBox="0 0 600 440"
              className="w-full h-auto block select-none"
              role="img"
              aria-label={`Illustrated portrait of ${weddingData.couple.groomShort} and ${weddingData.couple.brideShort} framed by mandalas and a floral heart`}
            >
              <defs>
                <linearGradient id="stageWall" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFDF5" />
                  <stop offset="100%" stopColor="#FBF4DE" />
                </linearGradient>
                <linearGradient id="stageFloor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#DEB596" />
                  <stop offset="45%" stopColor="#E5C1A2" />
                  <stop offset="100%" stopColor="#EED1B7" />
                </linearGradient>
                <radialGradient id="centerGlow" cx="50%" cy="46%" r="48%">
                  <stop offset="0%" stopColor="#FFF6D6" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#FFFDF5" stopOpacity="0" />
                </radialGradient>
                <clipPath id="reflectionClip">
                  <rect x="0" y="378" width="600" height="62" />
                </clipPath>
              </defs>

              {/* Soft Warm Wall & Glow */}
              <rect x="0" y="0" width="600" height="378" fill="url(#stageWall)" />
              <rect x="0" y="0" width="600" height="378" fill="url(#centerGlow)" />

              {/* Warm Floor Band */}
              <motion.rect
                x="0"
                y="378"
                width="600"
                height="62"
                fill="url(#stageFloor)"
                style={{ opacity: floorOpacity }}
              />
              <line x1="0" y1="378" x2="600" y2="378" stroke="#CFA17D" strokeWidth="1" opacity="0.55" />

              {/* Left & Right Rotating Mandalas + Floral Heart Arch */}
              <motion.g
                style={{
                  scale: heartScale,
                  opacity: heartOpacity,
                  transformOrigin: '300px 235px',
                }}
              >
                {/* Left Ornate Mandala */}
                <g transform="translate(172, 152)">
                  <motion.g style={{ rotate: leftMandalaRotate }}>
                    <OrnateMandala id="left-mandala" />
                  </motion.g>
                </g>

                {/* Right Ornate Mandala */}
                <g transform="translate(426, 156)">
                  <motion.g style={{ rotate: rightMandalaRotate }}>
                    <OrnateMandala id="right-mandala" />
                  </motion.g>
                </g>

                {/* Delicate Botanical Leaves around Heart */}
                {[
                  { x: 240, y: 102, r: -30 },
                  { x: 356, y: 108, r: 35 },
                  { x: 160, y: 182, r: -65 },
                  { x: 438, y: 204, r: 65 },
                  { x: 149, y: 266, r: -85 },
                  { x: 438, y: 288, r: 85 },
                  { x: 188, y: 342, r: -45 },
                  { x: 388, y: 356, r: 45 },
                ].map((leaf, i) => (
                  <ellipse
                    key={i}
                    cx={leaf.x}
                    cy={leaf.y}
                    rx="5"
                    ry="11"
                    fill="#7FA67B"
                    opacity="0.72"
                    transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}
                  />
                ))}

                {/* Heart-Shaped Floral Wreath */}
                {heartFlowers.map((flower, idx) => (
                  <GarlandFlower key={idx} {...flower} />
                ))}
              </motion.g>

              {/* Lightweight Ground Reflection Silhouettes */}
              <g clipPath="url(#reflectionClip)" opacity="0.22">
                <motion.g style={{ x: groomX, opacity: coupleOpacity }}>
                  <path d="M198 386 L252 386 L246 438 L201 438 Z" fill="#8B4E3C" />
                </motion.g>
                <motion.g style={{ x: brideX, opacity: coupleOpacity }}>
                  <path d="M260 388 C295 394 375 394 436 384 L418 438 L272 438 Z" fill="#7D2A2F" />
                </motion.g>
              </g>

              {/* Subtle Ground Contact Shadows */}
              <motion.ellipse
                cx="228"
                cy="387"
                rx="38"
                ry="6"
                fill="#5A2828"
                opacity="0.16"
                style={{ x: groomX }}
              />
              <motion.ellipse
                cx="346"
                cy="390"
                rx="82"
                ry="7"
                fill="#5A2828"
                opacity="0.18"
                style={{ x: brideX }}
              />

              {/* Groom gliding in from Left */}
              <motion.g style={{ x: groomX, opacity: coupleOpacity }}>
                <GroomIllustration />
              </motion.g>

              {/* Bride gliding in from Right */}
              <motion.g style={{ x: brideX, opacity: coupleOpacity }}>
                <BrideIllustration />
              </motion.g>
            </svg>
          </div>

          {/* Bottom Caption — always visible and seamlessly joined to the warm floor */}
          <div className="bg-gradient-to-b from-[#EED1B7] via-[#F4DEC8] to-[#FAF0E2] border-t border-[#CFA17D]/35 py-7 sm:py-9 px-6 text-center flex-1 flex flex-col justify-center">
            <p className="font-editorial italic text-lg sm:text-2xl text-[#0D1F16] font-bold">
              Forever Begins Together
            </p>
            <p className="font-ui text-[10px] sm:text-xs font-bold uppercase tracking-[0.24em] text-[#1E3528] mt-1.5">
              13 December 2026 • Muloor &amp; Kapu
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
