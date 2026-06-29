import { useState } from "react";
import { Experiment } from "../../types";

export default function PotentiometerSim({ experiment }: { experiment: Experiment }) {
  const [jockeyPos, setJockeyPos] = useState(500); // 0 to 1000 cm (10m wire)
  const [activeCell, setActiveCell] = useState<1 | 2>(1);
  
  // Real EMFs
  const e1 = 1.5; // V
  const e2 = 1.2; // V
  const driverEMF = 2.0; // V
  
  // Balance points (L = (E / E_driver) * 1000 cm)
  const balance1 = (e1 / driverEMF) * 1000;
  const balance2 = (e2 / driverEMF) * 1000;
  
  const currentBalance = activeCell === 1 ? balance1 : balance2;
  const deflection = (jockeyPos - currentBalance) * 0.1; // Arbitrary scale

  return (
    <div className="flex-1 flex flex-col h-full p-6">
      <div className="flex-1 w-full bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col relative overflow-hidden mb-6">
        <div className="absolute top-4 left-4 flex gap-2 z-30">
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">{experiment.category}</div>
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">Potentiometer</div>
        </div>

        <div className="absolute top-4 right-4 flex gap-2 z-30">
          <button 
            onClick={() => setActiveCell(1)}
            className={`px-3 py-1 text-xs font-medium rounded shadow-sm transition-colors ${activeCell === 1 ? "bg-blue-600 text-white border-blue-600" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
          >
            Connect Cell E₁
          </button>
          <button 
            onClick={() => setActiveCell(2)}
            className={`px-3 py-1 text-xs font-medium rounded shadow-sm transition-colors ${activeCell === 2 ? "bg-blue-600 text-white border-blue-600" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
          >
            Connect Cell E₂
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center bg-slate-50 relative p-8">
          <div className="relative w-full max-w-4xl h-64 flex flex-col items-center justify-center">
            
            {/* Primary Circuit */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet">
               {/* Driver Battery loop */}
               <path d="M 100 200 L 100 50 L 350 50" fill="none" stroke="#1e293b" strokeWidth="3" />
               <path d="M 450 50 L 700 50 L 700 200" fill="none" stroke="#1e293b" strokeWidth="3" />
               {/* Driver Battery */}
               <line x1="350" y1="30" x2="350" y2="70" stroke="#1e293b" strokeWidth="3" />
               <line x1="370" y1="40" x2="370" y2="60" stroke="#1e293b" strokeWidth="6" />
               <line x1="390" y1="30" x2="390" y2="70" stroke="#1e293b" strokeWidth="3" />
               <line x1="410" y1="40" x2="410" y2="60" stroke="#1e293b" strokeWidth="6" />
               <line x1="410" y1="50" x2="450" y2="50" stroke="#1e293b" strokeWidth="3" />
               <text x="380" y="20" fontSize="16" fontWeight="bold" textAnchor="middle" fill="#1e293b">Driver Cell (2V)</text>

               {/* Potentiometer Wire (10 segments) */}
               {Array.from({ length: 10 }).map((_, i) => (
                 <line 
                   key={i} 
                   x1="100" y1={200 + i * 10} 
                   x2="700" y2={200 + i * 10} 
                   stroke="#64748b" strokeWidth="4" 
                 />
               ))}
               {/* Connectors between wire segments */}
               {Array.from({ length: 9 }).map((_, i) => (
                 <line 
                   key={`c-${i}`} 
                   x1={i % 2 === 0 ? "700" : "100"} y1={200 + i * 10} 
                   x2={i % 2 === 0 ? "700" : "100"} y2={210 + i * 10} 
                   stroke="#b45309" strokeWidth="8" strokeLinecap="square"
                 />
               ))}

               {/* Secondary Circuit */}
               <path d="M 100 200 L 50 200 L 50 350 L 350 350" fill="none" stroke="#3b82f6" strokeWidth="3" />
               <path d="M 450 350 L 550 350 L 550 310" fill="none" stroke="#3b82f6" strokeWidth="3" />
               
               {/* Cell E1 or E2 */}
               <line x1="350" y1="330" x2="350" y2="370" stroke="#3b82f6" strokeWidth="3" />
               <line x1="370" y1="340" x2="370" y2="360" stroke="#3b82f6" strokeWidth="6" />
               <line x1="370" y1="350" x2="450" y2="350" stroke="#3b82f6" strokeWidth="3" />
               <text x="360" y="325" fontSize="16" fontWeight="bold" textAnchor="middle" fill="#3b82f6">E{activeCell}</text>

               {/* Jockey wire path based on jockeyPos */}
               {(() => {
                 const wireIdx = Math.floor(jockeyPos / 100);
                 const remainder = jockeyPos % 100;
                 // wireIdx 0 is first wire, y=200
                 const yPos = 200 + wireIdx * 10;
                 // If even wireIdx (0, 2, 4), goes left to right, so x = 100 + remainder*6
                 // If odd wireIdx (1, 3, 5), goes right to left, so x = 700 - remainder*6
                 const xPos = wireIdx % 2 === 0 ? 100 + remainder * 6 : 700 - remainder * 6;
                 
                 return (
                   <>
                     <path d={`M 550 270 L 550 250 L ${xPos} 250 L ${xPos} ${yPos}`} fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="5 5" />
                     <path d={`M ${xPos - 5} ${yPos - 10} L ${xPos + 5} ${yPos - 10} L ${xPos} ${yPos} Z`} fill="#ef4444" />
                   </>
                 );
               })()}
            </svg>

            {/* Galvanometer */}
            <div className="absolute top-[290px] left-[550px] -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white border-4 border-slate-700 rounded-full flex flex-col items-center justify-center shadow-lg z-10">
               <span className="text-[10px] font-bold text-slate-500 mb-1">G</span>
               {/* Scale */}
               <div className="w-10 h-10 border-t-2 border-slate-300 rounded-full absolute top-2 border-l-transparent border-r-transparent border-b-transparent"></div>
               {/* Needle */}
               <div 
                 className="w-0.5 h-6 bg-red-600 absolute bottom-4 origin-bottom transition-all duration-300 ease-out"
                 style={{ transform: `rotate(${Math.max(-45, Math.min(45, deflection))}deg)` }}
               ></div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 flex items-center justify-center gap-6 bg-white shrink-0">
          <div className="flex items-center gap-4 w-full max-w-xl">
            <span className="text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">Jockey (l):</span>
            <input 
              type="range" 
              min="0" max="1000" step="1"
              value={jockeyPos} 
              onChange={(e) => setJockeyPos(parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
            />
            <span className="text-sm font-mono font-bold text-red-600 w-20">{jockeyPos} cm</span>
          </div>
        </div>
      </div>

      <div className="h-48 shrink-0 grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
           <h3 className="text-sm font-bold text-gray-700 mb-4">Galvanometer Status</h3>
           <div className="flex-1 flex flex-col justify-center items-center">
              <div className={`text-2xl font-bold font-mono ${Math.abs(deflection) < 0.5 ? 'text-green-500' : 'text-red-500'}`}>
                {Math.abs(deflection) < 0.5 ? "BALANCED" : "UNBALANCED"}
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center max-w-xs">
                {Math.abs(deflection) < 0.5 
                  ? "The potentiometer is balanced." 
                  : "Slide the jockey to find the null point (zero deflection)."}
              </p>
           </div>
        </div>
        
        <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
           <h3 className="text-sm font-bold text-gray-700 mb-4">Readings & Comparison</h3>
           <div className="flex-1 flex flex-col justify-center space-y-4">
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Balance Length (l{activeCell})</span>
                 <span className="text-lg font-mono font-bold text-blue-600">
                   {Math.abs(deflection) < 0.5 ? `${jockeyPos} cm` : "--"}
                 </span>
               </div>
               <div className="flex justify-between items-end">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Ratio (E₁ / E₂) = (l₁ / l₂)</span>
                 <div className="flex items-center gap-2">
                   <span className="text-sm font-mono text-slate-500">
                     Known: {(e1/e2).toFixed(2)}
                   </span>
                 </div>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
}
