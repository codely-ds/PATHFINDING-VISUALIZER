export type NodeType = 'start' | 'end' | 'wall' | 'weight' | 'empty' | 'visited' | 'path';

export interface GridNode {
  row: number;
  col: number;
  type: NodeType;
  weight: number; // 1 for normal, >1 for weighted nodes (traffic/mud)
  distance: number;
  isVisited: boolean;
  isPath: boolean;
  previousNode: GridNode | null;
  f: number; // For A*
  g: number; // For A*
  h: number; // For A*
}

export type Algorithm = 'dijkstra' | 'astar' | 'bfs' | 'dfs';

export interface PathfindingResult {
  visitedNodes: GridNode[];
  path: GridNode[];
  executionTime: number;
}
