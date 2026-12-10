import React from 'react';

const SEGMENTS = [0, 1, 2, 3, 4, 5, 6, 7];

export const KittScannerBar: React.FC = () => {
  return (
    <div
      className="relative w-full h-2 bg-[#05070A] border-b border-white/10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="max-w-3xl mx-auto h-full grid grid-cols-8 gap-1 px-2 relative">
        {SEGMENTS.map((idx) => (
          <div
            key={idx}
            className="h-full bg-[#240608] rounded-[1px]"
          />
        ))}
        <div
          className="kitt-scanner-beam pointer-events-none absolute inset-y-0 left-0 w-1/3"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,30,30,0.45) 20%, #FF1E1E 50%, rgba(255,30,30,0.45) 80%, transparent 100%)',
            boxShadow: '0 0 18px 2px rgba(255, 30, 30, 0.75)',
          }}
        />
      </div>
    </div>
  );
};
