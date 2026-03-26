import { dijkstra, aStar, bfs, dfs } from '../algorithms/index';
import { GridNode } from '../utils/types';

// We need to handle the message from the main thread
self.onmessage = (e: MessageEvent) => {
  const { grid, startNode, endNode, algorithm } = e.data;

  // The grid passed here is a structured clone.
  // We need to find the actual start and end node objects in the new grid instance
  // because the startNode and endNode passed are just copies/coordinates.
  
  const newGrid = grid as GridNode[][];
  const newStartNode = newGrid[startNode.row][startNode.col];
  const newEndNode = newGrid[endNode.row][endNode.col];

  let result;
  
  switch (algorithm) {
    case 'dijkstra':
      result = dijkstra(newGrid, newStartNode, newEndNode);
      break;
    case 'astar':
      result = aStar(newGrid, newStartNode, newEndNode);
      break;
    case 'bfs':
      result = bfs(newGrid, newStartNode, newEndNode);
      break;
    case 'dfs':
      result = dfs(newGrid, newStartNode, newEndNode);
      break;
    default:
      result = dijkstra(newGrid, newStartNode, newEndNode);
  }

  // We cannot send back the grid nodes directly if they contain circular references or if they are too large.
  // We should just send back the coordinates of visited nodes and the path.
  
  const visitedCoords = result.visitedNodes.map(node => ({ row: node.row, col: node.col }));
  const pathCoords = result.path.map(node => ({ row: node.row, col: node.col }));

  self.postMessage({
    visitedCoords,
    pathCoords,
    executionTime: result.executionTime
  });
};
