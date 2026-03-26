import { GridNode } from '../utils/types';

export const generateRandomMaze = (grid: GridNode[][], startNode: GridNode, endNode: GridNode): GridNode[][] => {
  const newGrid = grid.map(row => row.map(node => ({ ...node })));
  
  for (let row = 0; row < newGrid.length; row++) {
    for (let col = 0; col < newGrid[0].length; col++) {
      if ((row === startNode.row && col === startNode.col) || (row === endNode.row && col === endNode.col)) continue;
      if (Math.random() < 0.3) {
        newGrid[row][col].type = 'wall';
      }
    }
  }
  return newGrid;
};
