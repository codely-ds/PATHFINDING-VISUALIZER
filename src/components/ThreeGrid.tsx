import React from 'react';

const ThreeGrid: React.FC = () => {
  return (
    <div className="w-full h-[600px] bg-slate-900 rounded-lg shadow-2xl border border-slate-700 flex flex-col items-center justify-center text-white p-8 text-center">
      <div className="bg-blue-600 p-4 rounded-full mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.912 5.813a2 2 0 011.272 1.272L21 12l-5.813 1.912a2 2 0 01-1.272 1.272L12 21l-1.912-5.813a2 2 0 01-1.272-1.272L3 12l5.813-1.912a2 2 0 011.272-1.272L12 3z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold mb-2">3D Visualization Mode</h2>
      <p className="text-slate-400 max-w-md">
        The 3D engine is currently disabled to optimize build performance in this environment.
        <br/><br/>
        To enable full 3D features, please clone the repository and run locally with increased memory limits.
      </p>
    </div>
  );
};

export default ThreeGrid;
