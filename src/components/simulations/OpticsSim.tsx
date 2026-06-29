import { useState } from "react";
import { Experiment } from "../../types";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function OpticsSim({ experiment }: { experiment: Experiment }) {
  const [objectDistance, setObjectDistance] = useState(30); // cm
  const focalLength = 15; // cm
  const isConvex = experiment.id.includes("21.1"); // Exp 21.1 is convex, 21.2 is concave
  
  // Calculate image distance (1/v - 1/u = 1/f for lens, using real is positive convention or standard)
  // Let's use 1/v = 1/f + 1/u (with sign convention)
  // If convex (f > 0), real object (u < 0) -> 1/v = 1/15 + 1/-30 = 1/30 -> v = 30
  const u = -objectDistance;
  const f = isConvex ? focalLength : -focalLength;
  const v = 1 / ((1/f) - (1/u));
  
  const magnification = v / u;
  
  // For plotting 1/u vs 1/v
  const chartData = Array.from({ length: 8 }).map((_, i) => {
    const testU = -(20 + i * 5); // From 20 to 55
    const testV = 1 / ((1/f) - (1/testU));
    return {
      invU: parseFloat((1/Math.abs(testU)).toFixed(3)),
      invV: parseFloat((1/testV).toFixed(3))
    };
  });

  return (
    <div className="flex-1 flex flex-col h-full p-6">
      <div className="flex-1 w-full bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col relative overflow-hidden mb-6">
        <div className="absolute top-4 left-4 flex gap-2 z-30">
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">{experiment.category}</div>
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">{isConvex ? 'Convex Lens' : 'Concave Lens'}</div>
        </div>

        <div className="flex-1 flex items-center justify-center bg-slate-50 relative">
          <div className="relative w-full max-w-4xl h-64 flex flex-col items-center justify-center">
             
             {/* Optical Axis */}
             <div className="absolute w-[80%] h-px bg-gray-400 top-1/2 -translate-y-1/2 border-dashed border-gray-400"></div>
             
             {/* Lens */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                {isConvex ? (
                  <div className="w-4 h-32 bg-blue-200/50 border border-blue-400 rounded-[100%] backdrop-blur-sm"></div>
                ) : (
                  <div className="w-8 h-32 flex justify-between relative">
                     <div className="w-4 h-full border-r-[8px] border-blue-200/50 rounded-r-[100%] absolute left-0"></div>
                     <div className="w-4 h-full border-l-[8px] border-blue-200/50 rounded-l-[100%] absolute right-0"></div>
                  </div>
                )}
                <div className="text-[10px] font-mono text-gray-500 mt-2">Lens</div>
             </div>

             {/* Object */}
             <div 
               className="absolute top-1/2 -translate-y-full w-2 bg-slate-800 transition-all duration-300"
               style={{ 
                 height: '40px', 
                 left: `calc(50% - ${objectDistance * 5}px)`,
                 transformOrigin: 'bottom center'
               }}
             >
                <div className="w-0 h-0 border-l-[4px] border-r-[4px] border-b-[8px] border-l-transparent border-r-transparent border-b-slate-800 absolute -top-[8px] -left-[3px]"></div>
                <div className="absolute -bottom-6 text-[10px] font-mono text-gray-500 w-24 -translate-x-1/2">u = {objectDistance} cm</div>
             </div>

             {/* Image */}
             <div 
               className="absolute top-1/2 w-2 bg-indigo-500 opacity-70 transition-all duration-300"
               style={{ 
                 height: `${Math.abs(magnification) * 40}px`, 
                 left: `calc(50% + ${v * 5}px)`,
                 transformOrigin: v > 0 ? 'top center' : 'bottom center',
                 transform: v > 0 ? 'none' : 'translateY(-100%)',
                 zIndex: 5
               }}
             >
                <div className={`w-0 h-0 border-l-[4px] border-r-[4px] ${v > 0 ? 'border-t-[8px] border-t-indigo-500 -bottom-[8px]' : 'border-b-[8px] border-b-indigo-500 -top-[8px]'} border-l-transparent border-r-transparent absolute -left-[3px]`}></div>
                <div className={`absolute ${v > 0 ? '-bottom-6' : '-top-6'} text-[10px] font-mono text-indigo-500 w-24 -translate-x-1/2`}>v = {Math.abs(v).toFixed(1)} cm</div>
             </div>

             {/* Ray traces (simplified) */}
             <svg className="absolute w-[80%] h-full top-0 left-[10%] pointer-events-none opacity-30">
                {/* Parallel ray */}
                <line x1={`calc(50% - ${objectDistance * 5}px)`} y1="calc(50% - 40px)" x2="50%" y2="calc(50% - 40px)" stroke="#3b82f6" strokeWidth="1" />
                <line x1="50%" y1="calc(50% - 40px)" x2={`calc(50% + ${v * 5}px)`} y2={`calc(50% ${v > 0 ? '+' : '-'} ${Math.abs(magnification) * 40}px)`} stroke="#3b82f6" strokeWidth="1" />
                
                {/* Optical center ray */}
                <line x1={`calc(50% - ${objectDistance * 5}px)`} y1="calc(50% - 40px)" x2={`calc(50% + ${v * 5}px)`} y2={`calc(50% ${v > 0 ? '+' : '-'} ${Math.abs(magnification) * 40}px)`} stroke="#3b82f6" strokeWidth="1" />
             </svg>
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 flex items-center justify-center gap-6 bg-white shrink-0">
          <div className="flex items-center gap-4 min-w-[300px]">
            <span className="text-xs font-semibold text-gray-500 uppercase">Object Distance (u):</span>
            <input 
              type="range" 
              min="20" max="60" step="1"
              value={objectDistance} 
              onChange={(e) => setObjectDistance(parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="text-sm font-mono font-bold text-blue-600 w-12">{objectDistance}cm</span>
          </div>
        </div>
      </div>

      <div className="h-64 shrink-0 grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
          <h3 className="text-sm font-bold text-gray-700 mb-4">Graph of 1/v vs 1/u</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis 
                  dataKey="invU" 
                  type="number" 
                  domain={['auto', 'auto']} 
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  axisLine={{ stroke: '#cbd5e1' }}
                  tickLine={false}
                />
                <YAxis 
                  domain={['auto', 'auto']}
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  axisLine={{ stroke: '#cbd5e1' }}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#2563eb', fontWeight: 'bold' }}
                />
                <Line 
                  type="linear" 
                  dataKey="invV" 
                  stroke="#2563eb" 
                  strokeWidth={2}
                  dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#2563eb' }} 
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
           <h3 className="text-sm font-bold text-gray-700 mb-4">Properties</h3>
           <div className="flex-1 flex flex-col justify-center space-y-4">
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Image Type</span>
                 <span className="text-sm font-bold text-slate-800">{v > 0 ? "Real & Inverted" : "Virtual & Erect"}</span>
               </div>
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Image Distance (v)</span>
                 <span className="text-lg font-mono text-blue-600 font-bold">{Math.abs(v).toFixed(1)} <span className="text-xs text-gray-400 font-sans">cm</span></span>
               </div>
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Magnification</span>
                 <span className="text-lg font-mono text-orange-600 font-bold">{Math.abs(magnification).toFixed(2)}x</span>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
}
