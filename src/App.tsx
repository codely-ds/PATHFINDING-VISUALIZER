import React, { Suspense } from 'react';
import Grid from './components/Grid';
import Controls from './components/Controls';
import { PathfindingProvider, usePathfinding } from './context/PathfindingContext';

const ThreeGrid = React.lazy(() => import('./components/ThreeGrid'));
import { Link, Code2, Map } from 'lucide-react';

const MainContent: React.FC = () => {
  const { is3DMode } = usePathfinding();

  return (
    <div className="flex flex-col items-center w-full max-w-7xl mx-auto p-4">
      <header className="w-full flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
             <Map size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Pathfinding Visualizer <span className="text-blue-600">Pro</span></h1>
            <p className="text-sm text-slate-500">Interactive Algorithm Visualization</p>
          </div>
        </div>
        <a href="#" className="text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-2 text-sm font-medium">
           <Link size={18} />
           <span>View Source</span>
        </a>
      </header>

      <Controls />

      <div className="w-full relative">
         {is3DMode ? (
             <Suspense fallback={<div className="w-full h-[600px] bg-slate-900 rounded-lg flex items-center justify-center text-white">Loading 3D Engine...</div>}>
                 <ThreeGrid />
             </Suspense>
         ) : <Grid />}
      </div>

      <footer className="mt-8 text-center text-slate-400 text-sm flex flex-col gap-2">
        <p>
            Drag Start/End nodes to visualize instantly. Draw walls to create obstacles.
        </p>
        <div className="flex items-center justify-center gap-4 mt-2">
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-sm"></div> Start Node
            </div>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-sm"></div> End Node
            </div>
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-slate-800 rounded-sm"></div> Wall
            </div>
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-cyan-400 rounded-sm"></div> Visited
            </div>
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-sm"></div> Shortest Path
            </div>
        </div>
        <p className="mt-4 flex items-center justify-center gap-2">
            <Code2 size={14} /> Built with React, Three.js & Web Workers
        </p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <PathfindingProvider>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-200">
        <MainContent />
      </div>
    </PathfindingProvider>
  );
};

export default App;
