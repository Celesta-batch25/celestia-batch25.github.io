import { useState } from "react";
import { Experiment } from "../../types";

export default function VernierCalliperSim({ experiment }: { experiment: Experiment }) {
  const [reading, setReading] = useState(0); // in mm
  const [objectType, setObjectType] = useState<"none" | "block" | "sphere" | "cylinder">("none");
  
  const objects = {
    block: 24.3,
    sphere: 18.7,
    cylinder: 31.4,
  };

  const handleObjectChange = (type: "none" | "block" | "sphere" | "cylinder") => {
    setObjectType(type);
    if (type !== "none") {
      setReading(objects[type]);
    } else {
      setReading(0);
    }
  };

  const calculateVernierCoincidence = (value: number) => {
    return Math.round((value % 1) * 10);
  };

  const mainScaleReading = Math.floor(reading);
  const vernierCoincidence = calculateVernierCoincidence(reading);
  const totalReading = mainScaleReading + vernierCoincidence * 0.1;

  return (
    <div className="flex-1 flex flex-col h-full p-6">
      {/* Top: Interactive Simulation Canvas */}
      <div className="flex-1 w-full bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col relative overflow-hidden mb-6">
        <div className="absolute top-4 left-4 flex gap-2 z-30">
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">Measurement</div>
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">{experiment.title}</div>
        </div>
        
        <div className="absolute top-4 right-4 flex gap-2 z-30">
          <button 
            onClick={() => handleObjectChange("none")}
            className={`px-3 py-1 text-xs font-medium rounded shadow-sm transition-colors ${objectType === "none" ? "bg-blue-600 text-white border-blue-600" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
          >
            Empty
          </button>
          <button 
            onClick={() => handleObjectChange("block")}
            className={`px-3 py-1 text-xs font-medium rounded shadow-sm transition-colors ${objectType === "block" ? "bg-blue-600 text-white border-blue-600" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
          >
            Wood Block
          </button>
          <button 
            onClick={() => handleObjectChange("sphere")}
            className={`px-3 py-1 text-xs font-medium rounded shadow-sm transition-colors ${objectType === "sphere" ? "bg-blue-600 text-white border-blue-600" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
          >
            Solid Sphere
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center bg-slate-50 relative">
          <div className="relative w-full max-w-2xl h-32 flex z-10">
            {/* Main scale */}
            <div className="absolute top-0 left-0 w-full h-16 bg-slate-300 border-b border-slate-400 rounded-tl-sm flex items-end overflow-hidden">
              <div className="absolute top-0 left-0 w-16 h-32 bg-slate-400 rounded-l-md border-r border-slate-500 z-10 flex flex-col items-end">
                 <div className="w-8 h-full bg-slate-400 border-l border-slate-500 rounded-bl-xl shadow-md"></div>
              </div>
              
              <div className="ml-16 w-full h-full relative">
                {Array.from({ length: 150 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`absolute bottom-0 bg-slate-600 ${i % 10 === 0 ? 'h-6 w-0.5' : i % 5 === 0 ? 'h-4 w-px' : 'h-2 w-px'}`}
                    style={{ left: `${i * 4}px` }}
                  >
                    {i % 10 === 0 && <span className="absolute -top-5 -left-1 text-[10px] font-mono">{i/10}</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Sliding Vernier scale */}
            <div 
              className="absolute top-16 h-16 bg-slate-200 border border-slate-400 shadow-md z-20 flex items-start transition-all duration-300 ease-out"
              style={{ left: `${64 + (reading * 4)}px`, width: '120px' }}
            >
              <div className="absolute top-0 -left-8 w-8 h-16 bg-slate-300 border border-slate-400 rounded-br-xl shadow-sm"></div>
              
              <div className="w-full h-full relative pl-2 pt-0.5">
                {Array.from({ length: 11 }).map((_, i) => (
                  <div 
                    key={`v-${i}`} 
                    className={`absolute top-0 bg-blue-600 ${i % 5 === 0 ? 'h-4 w-0.5' : 'h-2 w-px'}`}
                    style={{ left: `${2 + i * 3.6}px` }} 
                  >
                    {i % 5 === 0 && <span className="absolute top-4 -left-1 text-[8px] font-mono text-blue-700">{i}</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Object being measured */}
            {objectType !== "none" && (
              <div 
                className="absolute z-15 bg-amber-600 border border-amber-800 opacity-90 shadow-inner flex items-center justify-center text-white text-xs font-bold"
                style={{ 
                  top: '32px',
                  left: '64px', 
                  width: `${reading * 4}px`, 
                  height: '40px',
                  borderRadius: objectType === 'sphere' ? '50%' : '4px'
                }}
              >
                {objectType}
              </div>
            )}
          </div>
          
          <div className="absolute top-1/2 -translate-y-1/2 right-12 bg-white p-4 rounded-xl border border-gray-200 shadow-lg w-72 z-20">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Magnified View</h3>
            <div className="relative h-20 bg-slate-50 border border-gray-200 overflow-hidden rounded-lg">
               <div className="absolute top-0 left-0 w-[800px] h-10 border-b border-slate-300 flex items-end transition-transform duration-300"
                    style={{ transform: `translateX(-${(mainScaleReading - 2) * 20}px)` }}>
                  {Array.from({ length: 150 }).map((_, i) => (
                    <div 
                      key={`m-${i}`} 
                      className={`absolute bottom-0 bg-slate-600 ${i % 10 === 0 ? 'h-8 w-0.5' : i % 5 === 0 ? 'h-6 w-px' : 'h-4 w-px'}`}
                      style={{ left: `${i * 20}px` }}
                    >
                       {i % 10 === 0 && <span className="absolute -top-5 -left-1.5 text-[10px] font-mono text-slate-500">{i/10}</span>}
                    </div>
                  ))}
               </div>
               <div className="absolute bottom-0 h-10 w-full flex items-start pl-[40px]">
                  {Array.from({ length: 11 }).map((_, i) => (
                    <div 
                      key={`mv-${i}`} 
                      className={`absolute top-0 ${i === vernierCoincidence ? 'bg-blue-500 h-10 w-0.5 z-10' : 'bg-red-400'} ${i % 5 === 0 && i !== vernierCoincidence ? 'h-6 w-0.5' : i !== vernierCoincidence ? 'h-4 w-px' : ''}`}
                      style={{ left: `${40 + i * 18}px` }}
                    >
                      {i % 5 === 0 && <span className="absolute top-6 -left-1 text-[10px] font-mono text-red-700">{i}</span>}
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* Simulation Controls Overlay */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-center gap-4 bg-white shrink-0">
          <div className="text-xs text-gray-500 max-w-lg text-center">
             Select an object to measure it using the simulated vernier calliper. The magnified view highlights the coinciding lines.
          </div>
        </div>
      </div>

      {/* Bottom: Data Visualization Panel */}
      <div className="h-64 shrink-0 grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
          <h3 className="text-sm font-bold text-gray-700 mb-4">Calculation Breakdown</h3>
          <div className="flex-1 flex gap-8">
            <div className="flex-1 flex flex-col justify-center space-y-4">
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Main Scale Reading (MSR)</span>
                 <span className="text-lg font-mono text-slate-800">{mainScaleReading.toFixed(1)} <span className="text-xs text-gray-400">mm</span></span>
               </div>
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Vernier Coincidence (VC)</span>
                 <span className="text-lg font-mono text-slate-800">{vernierCoincidence} <span className="text-xs text-gray-400">div</span></span>
               </div>
            </div>
            <div className="w-px bg-gray-100"></div>
            <div className="flex-1 flex flex-col justify-center space-y-4">
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Least Count (LC)</span>
                 <span className="text-lg font-mono text-slate-800">0.1 <span className="text-xs text-gray-400">mm</span></span>
               </div>
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Vernier Scale Reading (VC × LC)</span>
                 <span className="text-lg font-mono text-slate-800">{(vernierCoincidence * 0.1).toFixed(1)} <span className="text-xs text-gray-400">mm</span></span>
               </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
           <h3 className="text-sm font-bold text-gray-700 mb-4">Final Result</h3>
           <div className="flex-1 flex flex-col items-center justify-center bg-blue-50 border border-blue-100 rounded-xl">
             <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">Total Reading</span>
             <div className="flex items-baseline gap-1">
               <span className="text-4xl font-mono font-bold text-blue-900">{totalReading.toFixed(1)}</span>
               <span className="text-sm font-medium text-blue-600">mm</span>
             </div>
             <div className="mt-4 text-[10px] font-mono text-blue-500 bg-white px-2 py-1 rounded shadow-sm border border-blue-100">
               MSR + VSR
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
