import React from 'react';
import { NodeType } from '../utils/types';
import { twMerge } from 'tailwind-merge';

interface NodeProps {
  row: number;
  col: number;
  type: NodeType;
  weight: number;
  isVisited: boolean;
  isPath: boolean;
  onMouseDown: (row: number, col: number) => void;
  onMouseEnter: (row: number, col: number) => void;
  onMouseUp: () => void;
}

const Node: React.FC<NodeProps> = ({
  row,
  col,
  type,
  isVisited,
  isPath,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
}) => {
  let extraClassName = 'bg-white';

  if (type === 'start') {
      extraClassName = 'bg-green-500 scale-110 shadow-lg z-20';
  } else if (type === 'end') {
      extraClassName = 'bg-red-500 scale-110 shadow-lg z-20';
  } else if (type === 'wall') {
      extraClassName = 'bg-slate-800 node-wall';
  } else if (type === 'weight') {
      extraClassName = 'bg-amber-700 opacity-80';
  } else if (isPath) {
      extraClassName = 'node-shortest-path z-10';
  } else if (isVisited) {
      extraClassName = 'node-visited';
  }

  return (
    <div
      id={`node-${row}-${col}`}
      className={twMerge(
        'w-6 h-6 border border-slate-200 transition-all duration-200 select-none cursor-pointer',
        extraClassName
      )}
      onMouseDown={() => onMouseDown(row, col)}
      onMouseEnter={() => onMouseEnter(row, col)}
      onMouseUp={() => onMouseUp()}
    >
        {type === 'weight' && (
            <div className="w-full h-full flex items-center justify-center">
                <span className="text-[10px] text-white font-bold">W</span>
            </div>
        )}
        {type === 'start' && (
            <div className="w-full h-full flex items-center justify-center">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
                  <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 10-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 101.06 1.06L12 13.06l1.72 1.72a.75.75 0 101.06-1.06L13.06 12l1.72-1.72a.75.75 0 10-1.06-1.06L12 10.94l-1.72-1.72z" clipRule="evenodd" />
                </svg>
            </div>
        )}
        {type === 'end' && (
             <div className="w-full h-full flex items-center justify-center">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
                  <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                </svg>
             </div>
        )}
    </div>
  );
};

export default React.memo(Node);
