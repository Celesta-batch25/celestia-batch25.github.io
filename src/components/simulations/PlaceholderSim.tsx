import { Experiment } from "../../types";
import { Info, Wrench, FlaskConical, Beaker, Zap, Magnet, Lightbulb } from "lucide-react";

export default function PlaceholderSim({ experiment }: { experiment: Experiment }) {
  // Select icon and colors based on category
  let Icon = FlaskConical;
  let color = "blue";
  
  if (experiment.category === "Mechanics") {
    Icon = Magnet;
    color = "slate";
  } else if (experiment.category === "Electricity" || experiment.category === "Electronics") {
    Icon = Zap;
    color = "amber";
  } else if (experiment.category === "Light") {
    Icon = Lightbulb;
    color = "yellow";
  } else if (experiment.category === "Thermal Physics") {
    Icon = Beaker;
    color = "orange";
  }

  return (
    <div className="flex-1 flex flex-col h-full p-6 relative">
      <style>{`
        @keyframes float-up {
          0% { transform: translateY(100px) rotate(0deg); opacity: 0; }
          20% { opacity: 0.5; }
          80% { opacity: 0.5; }
          100% { transform: translateY(-400px) rotate(360deg); opacity: 0; }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.8); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.5); }
          70% { transform: scale(1); box-shadow: 0 0 0 15px rgba(59, 130, 246, 0); }
          100% { transform: scale(0.8); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
        }
      `}</style>
      
      {/* Top: Interactive Simulation Canvas */}
      <div className="flex-1 w-full bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col relative overflow-hidden mb-6">
        <div className="absolute top-4 left-4 flex gap-2 z-30">
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">
            {experiment.category}
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-center bg-slate-900 p-8 relative overflow-hidden">
          {/* Abstract background animation acting as a generic generic visualizer */}
          <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-slate-800"></div>
             {Array.from({ length: 30 }).map((_, i) => (
                <div 
                  key={i}
                  className={`absolute rounded-full bg-${color}-400 blur-[1px]`}
                  style={{
                    width: Math.random() * 8 + 2 + 'px',
                    height: Math.random() * 8 + 2 + 'px',
                    left: Math.random() * 100 + '%',
                    top: '100%',
                    animation: `float-up ${Math.random() * 10 + 10}s linear infinite`,
                    animationDelay: `-${Math.random() * 10}s`,
                    opacity: 0
                  }}
                ></div>
             ))}
             
             {/* Center pulsing grid/field */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-slate-700/50 rounded-full flex items-center justify-center">
                <div className="w-48 h-48 border border-slate-700/50 rounded-full flex items-center justify-center">
                   <div className="w-32 h-32 border border-slate-700/50 rounded-full"></div>
                </div>
                
                <div className="absolute w-full h-px bg-slate-800"></div>
                <div className="absolute h-full w-px bg-slate-800"></div>
             </div>
          </div>
          
          <div className="text-center max-w-lg z-10 bg-slate-900/60 backdrop-blur-md p-8 rounded-2xl border border-slate-700/50 shadow-2xl">
            <div className={`w-16 h-16 mx-auto mb-4 bg-slate-800 rounded-2xl shadow-sm border border-slate-600 flex items-center justify-center animate-[pulse-ring_3s_infinite]`}>
              <Icon className={`w-8 h-8 text-${color}-400`} />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">{experiment.title}</h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-xs font-mono text-slate-400">STATUS:</span>
              <span className={`text-xs font-bold text-${color}-400 bg-${color}-900/30 px-2 py-0.5 rounded border border-${color}-700/30 uppercase tracking-wider`}>Initializing Matrix</span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              The physics engine and interaction handlers for this specific apparatus are currently being loaded into the workspace. In the meantime, you can explore the calibrated experiments like Vernier Callipers, Simple Pendulum, Micrometer, and Optics.
            </p>
          </div>
        </div>

        {/* Simulation Controls Overlay */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-center gap-4 bg-white shrink-0">
           <div className="text-sm text-gray-400 font-medium flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
             Calibration in progress...
           </div>
        </div>
      </div>

      {/* Bottom: Data Visualization Panel */}
      <div className="h-64 shrink-0 grid grid-cols-3 gap-6">
        {/* Graph Card */}
        <div className="col-span-2 bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-700">Data Visualization</h3>
            <div className="flex gap-2">
               <span className="flex items-center gap-1.5 text-[10px] font-medium text-gray-400"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Value</span>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center border border-dashed border-gray-200 rounded bg-gray-50 relative overflow-hidden">
             {/* Animated scanning line */}
             <div className="absolute top-0 left-0 w-full h-px bg-blue-400/50 shadow-[0_0_8px_rgba(59,130,246,0.8)] animate-[scan_2s_ease-in-out_infinite]"></div>
             <style>{`@keyframes scan { 0%, 100% { top: 0; opacity: 0; } 10% { opacity: 1; } 50% { top: 100%; } 90% { opacity: 1; } }`}</style>
             <span className="text-xs text-gray-400 font-medium font-mono uppercase tracking-widest">Awaiting Telemetry Stream</span>
          </div>
        </div>
        
        {/* Data Points Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
           <h3 className="text-sm font-bold text-gray-700 mb-4">Live Telemetry</h3>
           <div className="flex-1 flex flex-col space-y-2">
             {Array.from({ length: 4 }).map((_, i) => (
               <div key={i} className="flex justify-between items-center p-2 rounded bg-gray-50 border border-gray-100">
                 <div className="h-3 w-16 bg-gray-200 rounded animate-pulse" style={{ animationDelay: `${i * 150}ms` }}></div>
                 <div className="h-3 w-8 bg-gray-200 rounded animate-pulse" style={{ animationDelay: `${i * 150 + 75}ms` }}></div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
