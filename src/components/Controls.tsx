import React from 'react';
import { usePathfinding } from '../context/PathfindingContext';
import { Algorithm } from '../utils/types';
import { Play, RotateCcw, Trash2, Box, Grid3X3, Zap, Activity } from 'lucide-react';
import { generateRandomMaze } from '../algorithms/maze';

const Controls: React.FC = () => {
  const {
    algorithm,
    setAlgorithm,
    visualizing,
    runVisualizer,
    clearGrid,
    resetPath,
    grid,
    setGrid,
    startNodePos,
    endNodePos,
    is3DMode,
    setIs3DMode,
    stats,
    speed,
    setSpeed
  } = usePathfinding();

  const handleGenerateMaze = () => {
    if (visualizing) return;
    const startNode = grid[startNodePos.row][startNodePos.col];
    const endNode = grid[endNodePos.row][endNodePos.col];
    const newGrid = generateRandomMaze(grid, startNode, endNode);
    setGrid(newGrid);
  };

  return (
    <div className="bg-white p-4 shadow-md rounded-lg flex flex-wrap gap-4 items-center justify-between mb-4 border border-slate-200">
      <div className="flex flex-wrap gap-2 items-center">
        <div className="flex flex-col">
           <label className="text-xs font-bold text-slate-500 uppercase">Algorithm</label>
           <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value as Algorithm)}
            disabled={visualizing}
            className="border border-slate-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="dijkstra">Dijkstra's Algorithm</option>
            <option value="astar">A* Search</option>
            <option value="bfs">Breadth-First Search</option>
            <option value="dfs">Depth-First Search</option>
          </select>
        </div>

        <div className="flex flex-col">
            <label className="text-xs font-bold text-slate-500 uppercase">Speed</label>
            <select
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                disabled={visualizing}
                className="border border-slate-300 rounded px-2 py-1 text-sm"
            >
                <option value={50}>Slow</option>
                <option value={20}>Normal</option>
                <option value={5}>Fast</option>
                <option value={0}>Instant</option>
            </select>
        </div>
        
        <button
          onClick={runVisualizer}
          disabled={visualizing}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-sm"
        >
          <Play size={16} />
          Visualize
        </button>

        <button
          onClick={clearGrid}
          disabled={visualizing}
          className="flex items-center gap-2 bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 disabled:opacity-50 transition-colors shadow-sm"
        >
          <Trash2 size={16} />
          Clear
        </button>
        
        <button
          onClick={resetPath}
          disabled={visualizing}
          className="flex items-center gap-2 bg-slate-500 text-white px-3 py-2 rounded hover:bg-slate-600 disabled:opacity-50 transition-colors shadow-sm"
        >
          <RotateCcw size={16} />
          Reset Path
        </button>

         <button
          onClick={handleGenerateMaze}
          disabled={visualizing}
          className="flex items-center gap-2 bg-purple-500 text-white px-3 py-2 rounded hover:bg-purple-600 disabled:opacity-50 transition-colors shadow-sm"
        >
          <Grid3X3 size={16} />
          Maze
        </button>

        <button
          onClick={() => setIs3DMode(!is3DMode)}
          disabled={visualizing}
          className={`flex items-center gap-2 px-3 py-2 rounded border transition-colors shadow-sm ${is3DMode ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}`}
        >
          <Box size={16} />
          {is3DMode ? '2D View' : '3D View'}
        </button>
      </div>

      {stats && (
        <div className="flex gap-4 text-sm text-slate-600 bg-slate-50 px-3 py-1 rounded border border-slate-200">
            <div className="flex items-center gap-1">
                <Activity size={14} className="text-blue-500"/>
                <span className="font-bold">{stats.visitedNodes}</span> Visited
            </div>
            <div className="flex items-center gap-1">
                <Zap size={14} className="text-yellow-500"/>
                <span className="font-bold">{stats.pathLength}</span> Path
            </div>
             <div className="flex items-center gap-1">
                <span className="font-mono text-xs">{stats.time.toFixed(1)}ms</span>
            </div>
        </div>
      )}
    </div>
  );
};

export default Controls;
