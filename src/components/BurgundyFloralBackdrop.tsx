import React from 'react';

export const BurgundyFloralBackdrop: React.FC = () => {
  return (
    <>
      {/* Fixed Photorealistic Moody Burgundy & Pearl Floral Frame */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-[#EFEDED]"
      >
        {/* Desktop 16:9 Floral Frame */}
        <img
          src="/t10/floral-bg-desktop.jpg"
          alt=""
          className="hidden md:block w-full h-full object-cover object-center"
        />
        {/* Mobile 9:16 Floral Frame */}
        <img
          src="/t10/floral-bg-mobile.jpg"
          alt=""
          className="block md:hidden w-full h-full object-cover object-center"
        />
        {/* Soft luminous center studio vignette so center typography always stays crystal-clear */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 68% at 50% 50%, rgba(250, 249, 249, 0.72) 0%, rgba(242, 239, 239, 0.25) 68%, rgba(36, 8, 11, 0.08) 100%)',
          }}
        />
      </div>

      {/* Thin Inset Champagne-Gold Rectangular Frame (Screenshots 3–10) */}
      <div
        aria-hidden="true"
        className="fixed inset-2 sm:inset-3.5 border border-[#B59866]/55 pointer-events-none z-30"
      />
    </>
  );
};
