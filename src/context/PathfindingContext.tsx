import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Algorithm, GridNode, NodeType } from '../utils/types';

interface PathfindingContextType {
  grid: GridNode[][];
  setGrid: React.Dispatch<React.SetStateAction<GridNode[][]>>;
  algorithm: Algorithm;
  setAlgorithm: (algo: Algorithm) => void;
  visualizing: boolean;
  setVisualizing: (v: boolean) => void;
  clearGrid: () => void;
  resetPath: () => void;
  runVisualizer: () => void;
  speed: number;
  setSpeed: (s: number) => void;
  startNodePos: { row: number, col: number };
  endNodePos: { row: number, col: number };
  setStartNodePos: (pos: { row: number, col: number }) => void;
  setEndNodePos: (pos: { row: number, col: number }) => void;
  toggleNode: (row: number, col: number, type: NodeType) => void;
  handleMouseDown: (row: number, col: number) => void;
  handleMouseEnter: (row: number, col: number) => void;
  handleMouseUp: () => void;
  is3DMode: boolean;
  setIs3DMode: (v: boolean) => void;
  stats: { visitedNodes: number, pathLength: number, time: number } | null;
}

const PathfindingContext = createContext<PathfindingContextType | undefined>(undefined);

export const usePathfinding = () => {
  const context = useContext(PathfindingContext);
  if (!context) {
    throw new Error('usePathfinding must be used within a PathfindingProvider');
  }
  return context;
};

const ROWS = 25;
const COLS = 50;

const createNode = (row: number, col: number): GridNode => {
  return {
    row,
    col,
    type: 'empty',
    weight: 1,
    distance: Infinity,
    isVisited: false,
    isPath: false,
    previousNode: null,
    f: Infinity,
    g: Infinity,
    h: Infinity,
  };
};

const getInitialGrid = (startRow: number, startCol: number, endRow: number, endCol: number): GridNode[][] => {
  const grid: GridNode[][] = [];
  for (let row = 0; row < ROWS; row++) {
    const currentRow: GridNode[] = [];
    for (let col = 0; col < COLS; col++) {
      const node = createNode(row, col);
      if (row === startRow && col === startCol) node.type = 'start';
      if (row === endRow && col === endCol) node.type = 'end';
      currentRow.push(node);
    }
    grid.push(currentRow);
  }
  return grid;
};

export const PathfindingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [startNodePos, setStartNodePos] = useState({ row: 10, col: 10 });
  const [endNodePos, setEndNodePos] = useState({ row: 10, col: 40 });
  const [grid, setGrid] = useState<GridNode[][]>([]);
  const [algorithm, setAlgorithm] = useState<Algorithm>('dijkstra');
  const [visualizing, setVisualizing] = useState(false);
  const [speed, setSpeed] = useState(20);
  const [isMousePressed, setIsMousePressed] = useState(false);
  const [draggedNode, setDraggedNode] = useState<'start' | 'end' | null>(null);
  const [is3DMode, setIs3DMode] = useState(false);
  const [stats, setStats] = useState<{ visitedNodes: number, pathLength: number, time: number } | null>(null);

  const workerRef = useRef<Worker | null>(null);

  // Real-time update
  useEffect(() => {
      if (speed === 0 && !visualizing && stats) { // Only if already ran once (stats not null) or just force it
          runVisualizer();
      }
  }, [startNodePos, endNodePos]);

  useEffect(() => {
    const initialGrid = getInitialGrid(startNodePos.row, startNodePos.col, endNodePos.row, endNodePos.col);
    setGrid(initialGrid);
    
    // Initialize Worker
    workerRef.current = new Worker(new URL('../workers/pathfindingWorker.ts', import.meta.url), { type: 'module' });

    return () => {
        workerRef.current?.terminate();
    };
  }, []);

  const clearGrid = () => {
    if (visualizing) return;
    const newGrid = getInitialGrid(startNodePos.row, startNodePos.col, endNodePos.row, endNodePos.col);
    setGrid(newGrid);
    setStats(null);
  };

  const resetPath = () => {
     if (visualizing) return;
     // Clear DOM
     grid.forEach(row => {
         row.forEach(node => {
             const el = document.getElementById(`node-${node.row}-${node.col}`);
             if (el) {
                 el.classList.remove('node-visited', 'node-shortest-path', 'animate-visited', 'animate-path');
             }
         });
     });
     
     window.dispatchEvent(new CustomEvent('pathfinding:reset'));

     const newGrid = grid.map(row => row.map(node => ({
         ...node,
         distance: Infinity,
         isVisited: false,
         isPath: false,
         previousNode: null,
         f: Infinity,
         g: Infinity,
         h: Infinity
     })));
     setGrid(newGrid);
     setStats(null);
  };

  const toggleNode = (row: number, col: number, type: NodeType) => {
    if (visualizing) return;
    const newGrid = [...grid];
    const node = newGrid[row][col];
    
    // Don't overwrite start/end
    if (node.type === 'start' || node.type === 'end') return;

    if (type === 'wall') {
        node.type = node.type === 'wall' ? 'empty' : 'wall';
    } else if (type === 'weight') {
        node.type = node.type === 'weight' ? 'empty' : 'weight';
        node.weight = node.type === 'weight' ? 5 : 1;
    }
    setGrid(newGrid);
  };

  const handleMouseDown = (row: number, col: number) => {
    if (visualizing) return;
    const node = grid[row][col];
    if (node.type === 'start') {
        setDraggedNode('start');
        setIsMousePressed(true);
    } else if (node.type === 'end') {
        setDraggedNode('end');
        setIsMousePressed(true);
    } else {
        setIsMousePressed(true);
        toggleNode(row, col, 'wall'); // Default to wall drawing
    }
  };

  const handleMouseEnter = (row: number, col: number) => {
    if (!isMousePressed || visualizing) return;
    
    if (draggedNode) {
        // Move Start/End Node
        const newGrid = [...grid];
        // Clear old position
        if (draggedNode === 'start') {
            const oldStart = newGrid[startNodePos.row][startNodePos.col];
            oldStart.type = 'empty';
            setStartNodePos({ row, col });
            newGrid[row][col].type = 'start';
        } else {
            const oldEnd = newGrid[endNodePos.row][endNodePos.col];
            oldEnd.type = 'empty';
            setEndNodePos({ row, col });
            newGrid[row][col].type = 'end';
        }
        setGrid(newGrid);

        // Real-time update if speed is Instant
        if (speed === 0) {
            // We need to wait for state update or pass new positions directly.
            // State update is async. Let's run visualizer with new positions.
             // Debouncing might be needed for very large grids, but for 25x50 it should be fine.
             // We can't call runVisualizer directly because it uses state `startNodePos` which isn't updated yet.
             // So we should pass coords to runVisualizer or Refactor runVisualizer.
             // For now, let's just let the user drag, and we can add a useEffect to trigger runVisualizer when start/end changes IF speed is 0.
        }
    } else {
        // Draw Wall
        toggleNode(row, col, 'wall');
    }
  };

  const handleMouseUp = () => {
    setIsMousePressed(false);
    setDraggedNode(null);
  };

  const animate = (visitedNodes: {row: number, col: number}[], path: {row: number, col: number}[], executionTime: number) => {
    const visitedDelay = speed === 0 ? 0 : speed;

    if (speed === 0) {
        // Instant animation
         visitedNodes.forEach(node => {
            const el = document.getElementById(`node-${node.row}-${node.col}`);
            if (el && !el.className.includes('node-start') && !el.className.includes('node-end')) {
               el.classList.add('node-visited');
            }
             window.dispatchEvent(new CustomEvent('pathfinding:visited', { detail: { row: node.row, col: node.col } }));
         });
         path.forEach(node => {
            const el = document.getElementById(`node-${node.row}-${node.col}`);
            if (el && !el.className.includes('node-start') && !el.className.includes('node-end')) {
               el.classList.add('node-shortest-path');
               el.classList.add('z-10');
            }
             window.dispatchEvent(new CustomEvent('pathfinding:path', { detail: { row: node.row, col: node.col } }));
         });
         
         // Update grid state to persist visualization
         setGrid(prevGrid => {
             const newGrid = prevGrid.map(row => row.map(node => ({ ...node })));
             visitedNodes.forEach(n => {
                 if (newGrid[n.row][n.col].type !== 'start' && newGrid[n.row][n.col].type !== 'end') {
                     newGrid[n.row][n.col].isVisited = true;
                 }
             });
             path.forEach(n => {
                 if (newGrid[n.row][n.col].type !== 'start' && newGrid[n.row][n.col].type !== 'end') {
                     newGrid[n.row][n.col].isPath = true;
                 }
             });
             return newGrid;
         });

         setVisualizing(false);
         setStats({ visitedNodes: visitedNodes.length, pathLength: path.length, time: executionTime });
         return;
    }

    for (let i = 0; i <= visitedNodes.length; i++) {
        if (i === visitedNodes.length) {
            setTimeout(() => {
                animatePath(path, executionTime, visitedNodes);
            }, visitedDelay * i);
            return;
        }
        setTimeout(() => {
            const node = visitedNodes[i];
            const el = document.getElementById(`node-${node.row}-${node.col}`);
             if (el && !el.className.includes('node-start') && !el.className.includes('node-end')) {
                el.classList.add('node-visited');
            }
            window.dispatchEvent(new CustomEvent('pathfinding:visited', { detail: { row: node.row, col: node.col } }));
        }, visitedDelay * i);
    }
  };

  const animatePath = (path: {row: number, col: number}[], executionTime: number, visitedNodes: {row: number, col: number}[]) => {
      // If path is empty, just finish
      if (path.length === 0) {
          setVisualizing(false);
          setStats({
              visitedNodes: visitedNodes.length,
              pathLength: 0,
              time: executionTime
          });
          
           // Update grid state even if no path
            setGrid(prevGrid => {
                const newGrid = prevGrid.map(row => row.map(node => ({ ...node })));
                visitedNodes.forEach(n => {
                    if (newGrid[n.row][n.col].type !== 'start' && newGrid[n.row][n.col].type !== 'end') {
                        newGrid[n.row][n.col].isVisited = true;
                    }
                });
                return newGrid;
            });
          return;
      }

      for (let i = 0; i < path.length; i++) {
          setTimeout(() => {
              const node = path[i];
              const el = document.getElementById(`node-${node.row}-${node.col}`);
              if (el && !el.className.includes('node-start') && !el.className.includes('node-end')) {
                  el.classList.add('node-shortest-path');
                  el.classList.add('z-10');
              }
              window.dispatchEvent(new CustomEvent('pathfinding:path', { detail: { row: node.row, col: node.col } }));
              
              if (i === path.length - 1) {
                  // Final update of grid state
                   setGrid(prevGrid => {
                     const newGrid = prevGrid.map(row => row.map(node => ({ ...node })));
                     visitedNodes.forEach(n => {
                         if (newGrid[n.row][n.col].type !== 'start' && newGrid[n.row][n.col].type !== 'end') {
                             newGrid[n.row][n.col].isVisited = true;
                         }
                     });
                     path.forEach(n => {
                         if (newGrid[n.row][n.col].type !== 'start' && newGrid[n.row][n.col].type !== 'end') {
                             newGrid[n.row][n.col].isPath = true;
                         }
                     });
                     return newGrid;
                   });

                  setVisualizing(false);
                  setStats({
                      visitedNodes: visitedNodes.length,
                      pathLength: path.length,
                      time: executionTime
                  });
              }
          }, 50 * i);
      }
  };

  const runVisualizer = () => {
    if (visualizing) return;
    setVisualizing(true);
    resetPath();

    // Serialize grid for worker
    const gridCopy = grid.map(row => row.map(node => ({ ...node, previousNode: null })));

    if (workerRef.current) {
        workerRef.current.postMessage({
            grid: gridCopy,
            startNode: startNodePos,
            endNode: endNodePos,
            algorithm
        });

        workerRef.current.onmessage = (e) => {
            const { visitedCoords, pathCoords, executionTime } = e.data;
            setStats(prev => ({ ...prev, visitedNodes: visitedCoords.length, pathLength: pathCoords.length, time: executionTime }));
            animate(visitedCoords, pathCoords, executionTime);
        };
    }
  };

  return (
    <PathfindingContext.Provider
      value={{
        grid,
        setGrid,
        algorithm,
        setAlgorithm,
        visualizing,
        setVisualizing,
        clearGrid,
        resetPath,
        runVisualizer,
        speed,
        setSpeed,
        startNodePos,
        endNodePos,
        setStartNodePos,
        setEndNodePos,
        toggleNode,
        handleMouseDown,
        handleMouseEnter,
        handleMouseUp,
        is3DMode,
        setIs3DMode,
        stats
      }}
    >
      {children}
    </PathfindingContext.Provider>
  );
};
