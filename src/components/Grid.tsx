import React from 'react';
import Node from './Node';
import { usePathfinding } from '../context/PathfindingContext';

const Grid: React.FC = () => {
  const { grid, handleMouseDown, handleMouseEnter, handleMouseUp } = usePathfinding();

  return (
    <div className="flex justify-center items-center overflow-auto p-4 bg-slate-100 rounded-lg shadow-inner">
      <div className="grid gap-0 border-4 border-slate-700 bg-slate-300">
        {grid.map((row, rowIdx) => (
          <div key={rowIdx} className="flex">
            {row.map((node, nodeIdx) => (
              <Node
                key={`${rowIdx}-${nodeIdx}`}
                {...node}
                onMouseDown={handleMouseDown}
                onMouseEnter={handleMouseEnter}
                onMouseUp={handleMouseUp}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Grid;
