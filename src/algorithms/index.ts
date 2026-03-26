import { GridNode, PathfindingResult } from '../utils/types';

// Helper to get neighbors
const getNeighbors = (node: GridNode, grid: GridNode[][]): GridNode[] => {
  const neighbors: GridNode[] = [];
  const { row, col } = node;
  
  if (row > 0) neighbors.push(grid[row - 1][col]);
  if (row < grid.length - 1) neighbors.push(grid[row + 1][col]);
  if (col > 0) neighbors.push(grid[row][col - 1]);
  if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1]);
  
  return neighbors.filter(neighbor => neighbor.type !== 'wall');
};

const getAllNodes = (grid: GridNode[][]): GridNode[] => {
  const nodes: GridNode[] = [];
  for (const row of grid) {
    for (const node of row) {
      nodes.push(node);
    }
  }
  return nodes;
};

const backtrackPath = (endNode: GridNode): GridNode[] => {
  const path: GridNode[] = [];
  let currentNode: GridNode | null = endNode;
  while (currentNode !== null) {
    path.unshift(currentNode);
    currentNode = currentNode.previousNode;
  }
  return path;
};

// Dijkstra's Algorithm
export const dijkstra = (grid: GridNode[][], startNode: GridNode, endNode: GridNode): PathfindingResult => {
  const visitedNodesInOrder: GridNode[] = [];
  startNode.distance = 0;
  const unvisitedNodes = getAllNodes(grid);

  // Use a simple array sort (min-priority queue simulation)
  // For massive grids, a real MinHeap is better, but array sort is fine for visualizer scale (50x50)
  
  const startTime = performance.now();

  while (unvisitedNodes.length > 0) {
    unvisitedNodes.sort((a, b) => a.distance - b.distance);
    const closestNode = unvisitedNodes.shift();

    if (!closestNode || closestNode.distance === Infinity) break; // Trapped
    
    closestNode.isVisited = true;
    visitedNodesInOrder.push(closestNode);

    if (closestNode === endNode) break;

    const neighbors = getNeighbors(closestNode, grid);
    for (const neighbor of neighbors) {
      if (!neighbor.isVisited) {
        // Calculate new distance: current + weight (1 default, >1 for weighted terrain)
        const newDist = closestNode.distance + neighbor.weight;
        if (newDist < neighbor.distance) {
          neighbor.distance = newDist;
          neighbor.previousNode = closestNode;
        }
      }
    }
  }
  
  const executionTime = performance.now() - startTime;
  return {
    visitedNodes: visitedNodesInOrder,
    path: backtrackPath(endNode),
    executionTime
  };
};

// A* Algorithm
export const aStar = (grid: GridNode[][], startNode: GridNode, endNode: GridNode): PathfindingResult => {
  const visitedNodesInOrder: GridNode[] = [];
  const openSet: GridNode[] = [startNode];
  startNode.g = 0;
  startNode.f = Math.abs(startNode.row - endNode.row) + Math.abs(startNode.col - endNode.col); // Manhattan distance

  const startTime = performance.now();

  while (openSet.length > 0) {
    // Sort by f score
    openSet.sort((a, b) => a.f - b.f);
    const current = openSet.shift()!;

    visitedNodesInOrder.push(current);
    current.isVisited = true; // Mark as visited for visualization

    if (current === endNode) {
      const executionTime = performance.now() - startTime;
      return {
        visitedNodes: visitedNodesInOrder,
        path: backtrackPath(endNode),
        executionTime
      };
    }

    const neighbors = getNeighbors(current, grid);
    for (const neighbor of neighbors) {
      if (neighbor.isVisited) continue; // Skip already evaluated (closed set conceptually)

      // Calculate tentative g score
      const tentativeG = current.g + neighbor.weight;

      let inOpenSet = false;
      // Check if neighbor is in openSet (inefficient search, but okay for this scale)
      for(const node of openSet) {
          if(node === neighbor) {
              inOpenSet = true;
              break;
          }
      }

      if (tentativeG < neighbor.g) {
        neighbor.previousNode = current;
        neighbor.g = tentativeG;
        neighbor.h = Math.abs(neighbor.row - endNode.row) + Math.abs(neighbor.col - endNode.col);
        neighbor.f = neighbor.g + neighbor.h;

        if (!inOpenSet) {
          openSet.push(neighbor);
        }
      }
    }
  }

  const executionTime = performance.now() - startTime;
  return { visitedNodes: visitedNodesInOrder, path: [], executionTime }; // No path found
};

// BFS
export const bfs = (grid: GridNode[][], startNode: GridNode, endNode: GridNode): PathfindingResult => {
  const visitedNodesInOrder: GridNode[] = [];
  const queue: GridNode[] = [startNode];
  startNode.isVisited = true;
  startNode.distance = 0;

  const startTime = performance.now();

  while (queue.length > 0) {
    const current = queue.shift()!;
    visitedNodesInOrder.push(current);

    if (current === endNode) break;

    const neighbors = getNeighbors(current, grid);
    for (const neighbor of neighbors) {
      if (!neighbor.isVisited) {
        neighbor.isVisited = true;
        neighbor.previousNode = current;
        neighbor.distance = current.distance + 1; // BFS is unweighted usually, treat weight as 1 hop
        queue.push(neighbor);
      }
    }
  }

  const executionTime = performance.now() - startTime;
  return {
    visitedNodes: visitedNodesInOrder,
    path: backtrackPath(endNode),
    executionTime
  };
};

// DFS
export const dfs = (grid: GridNode[][], startNode: GridNode, endNode: GridNode): PathfindingResult => {
  const visitedNodesInOrder: GridNode[] = [];
  const stack: GridNode[] = [startNode];
  
  const startTime = performance.now();

  while (stack.length > 0) {
    const current = stack.pop()!;
    
    if (!current.isVisited) {
        current.isVisited = true;
        visitedNodesInOrder.push(current);

        if (current === endNode) break;

        const neighbors = getNeighbors(current, grid);
        // Push neighbors to stack (reverse order to prioritize right/down usually, varies)
        for (const neighbor of neighbors) {
             if (!neighbor.isVisited) {
                 neighbor.previousNode = current;
                 stack.push(neighbor);
             }
        }
    }
  }

  const executionTime = performance.now() - startTime;
  return {
    visitedNodes: visitedNodesInOrder,
    path: backtrackPath(endNode),
    executionTime
  };
};
