import React from 'react';

export const BackgroundCanvas: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Dark Ambient Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-15" />

      {/* Top Left Radial Blue Orb */}
      <div className="orb-glow-blue top-[-100px] left-[-100px]" />

      {/* Center Right Radial Purple Orb */}
      <div className="orb-glow-purple top-[40%] right-[-100px]" />

      {/* Bottom Left Cyan/Blue Ambient Glow */}
      <div className="orb-glow-blue bottom-[-100px] left-[20%]" />
    </div>
  );
};
