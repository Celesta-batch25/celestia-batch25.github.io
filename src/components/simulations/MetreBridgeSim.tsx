import { useState } from "react";
import { Experiment } from "../../types";
import { MoveLeft, MoveRight } from "lucide-react";

export default function MetreBridgeSim({ experiment }: { experiment: Experiment }) {
  const [jockeyPos, setJockeyPos] = useState(50); // 0 to 100 cm
  const [knownResistor, setKnownResistor] = useState(10); // Ohms
  
  // Real unknown resistance
  const unknownResistance = 15; // Ohms
  
  // Bridge equation: R / l1 = X / (100 - l1)  (where R is known, X is unknown)
  // Let's say R is left gap, X is right gap
  // At balance: l1 / (100 - l1) = R / X
  // l1_balance = 100 * R / (R + X)
  const balancePoint = (100 * knownResistor) / (knownResistor + unknownResistance);
  
  // Calculate galvanometer deflection based on how far we are from balance
  // If jockeyPos == balancePoint, deflection is 0
  const deflection = (jockeyPos - balancePoint) * 0.5; // Arbitrary scale for visuals

  return (
    <div className="flex-1 flex flex-col h-full p-6">
      <div className="flex-1 w-full bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col relative overflow-hidden mb-6">
        <div className="absolute top-4 left-4 flex gap-2 z-30">
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">{experiment.category}</div>
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">Metre Bridge</div>
        </div>

        <div className="flex-1 flex items-center justify-center bg-slate-50 relative p-8">
          <div className="relative w-full max-w-3xl h-64 flex flex-col items-center justify-center">
            
            {/* Metre Bridge Board */}
            <div className="absolute bottom-8 w-[90%] h-16 bg-amber-100 border-2 border-amber-800 rounded-sm shadow-md">
               {/* Meter Scale */}
               <div className="absolute bottom-2 w-[90%] left-[5%] h-6 bg-amber-50 border border-amber-900/30 flex justify-between px-1 items-end pb-1">
                  {Array.from({length: 11}).map((_, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div className="w-px h-2 bg-black"></div>
                      <span className="text-[8px] font-mono mt-0.5">{i * 10}</span>
                    </div>
                  ))}
               </div>
               {/* Resistance Wire */}
               <div className="absolute top-4 w-[90%] left-[5%] h-1 bg-slate-400 shadow-inner"></div>
               
               {/* Copper strips */}
               <div className="absolute top-0 left-[2%] w-8 h-8 bg-orange-300 border border-orange-500"></div>
               <div className="absolute top-0 right-[2%] w-8 h-8 bg-orange-300 border border-orange-500"></div>
               <div className="absolute top-0 left-[50%] -translate-x-1/2 w-48 h-8 bg-orange-300 border border-orange-500 flex justify-center items-center">
                 <div className="w-2 h-2 rounded-full bg-black"></div>
               </div>
            </div>

            {/* Circuit wiring */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet">
               {/* Left Gap (Known Resistor R) */}
               <path d="M 120 230 L 120 100 L 250 100" fill="none" stroke="#1e293b" strokeWidth="3" />
               <path d="M 350 100 L 320 100" fill="none" stroke="#1e293b" strokeWidth="3" />
               {/* Resistor symbol */}
               <path d="M 250 100 L 260 85 L 270 115 L 280 85 L 290 115 L 300 85 L 310 115 L 320 100" fill="none" stroke="#1e293b" strokeWidth="3" />
               <text x="285" y="70" fontSize="16" fontWeight="bold" fill="#1e293b">R ({knownResistor} Ω)</text>
               
               {/* Right Gap (Unknown Resistor X) */}
               <path d="M 480 100 L 510 100" fill="none" stroke="#1e293b" strokeWidth="3" />
               <path d="M 580 100 L 680 100 L 680 230" fill="none" stroke="#1e293b" strokeWidth="3" />
               {/* Resistor symbol */}
               <path d="M 510 100 L 520 85 L 530 115 L 540 85 L 550 115 L 560 85 L 570 115 L 580 100" fill="none" stroke="#1e293b" strokeWidth="3" />
               <text x="545" y="70" fontSize="16" fontWeight="bold" fill="#1e293b">X (? Ω)</text>

               {/* Galvanometer Wire */}
               <path d="M 400 230 L 400 170" fill="none" stroke="#ef4444" strokeWidth="3" />
               <path d={`M 400 130 L 400 150 L ${120 + jockeyPos * 5.6} 150 L ${120 + jockeyPos * 5.6} 240`} fill="none" stroke="#ef4444" strokeWidth="3" />
               
               {/* Jockey Arrow */}
               <path d={`M ${115 + jockeyPos * 5.6} 230 L ${125 + jockeyPos * 5.6} 230 L ${120 + jockeyPos * 5.6} 245 Z`} fill="#ef4444" />
            </svg>

            {/* Galvanometer */}
            <div className="absolute top-[120px] left-[50%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white border-4 border-slate-700 rounded-full flex flex-col items-center justify-center shadow-lg z-10">
               <span className="text-[10px] font-bold text-slate-500 mb-1">G</span>
               {/* Scale */}
               <div className="w-10 h-10 border-t-2 border-slate-300 rounded-full absolute top-2 border-l-transparent border-r-transparent border-b-transparent"></div>
               {/* Needle */}
               <div 
                 className="w-0.5 h-6 bg-red-600 absolute bottom-4 origin-bottom transition-all duration-300 ease-out"
                 style={{ transform: `rotate(${Math.max(-45, Math.min(45, deflection))}deg)` }}
               ></div>
            </div>

            {/* Battery and Switch (Bottom loop) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet">
               <path d="M 120 260 L 120 350 L 350 350" fill="none" stroke="#1e293b" strokeWidth="3" />
               <path d="M 450 350 L 680 350 L 680 260" fill="none" stroke="#1e293b" strokeWidth="3" />
               {/* Battery */}
               <line x1="350" y1="330" x2="350" y2="370" stroke="#1e293b" strokeWidth="3" />
               <line x1="370" y1="340" x2="370" y2="360" stroke="#1e293b" strokeWidth="6" />
               <line x1="390" y1="330" x2="390" y2="370" stroke="#1e293b" strokeWidth="3" />
               <line x1="410" y1="340" x2="410" y2="360" stroke="#1e293b" strokeWidth="6" />
               <line x1="410" y1="350" x2="450" y2="350" stroke="#1e293b" strokeWidth="3" />
            </svg>

          </div>
        </div>

        <div className="p-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-center gap-6 bg-white shrink-0">
          <div className="flex items-center gap-4 w-full max-w-sm">
            <span className="text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">Jockey (l₁):</span>
            <input 
              type="range" 
              min="0" max="100" step="0.1"
              value={jockeyPos} 
              onChange={(e) => setJockeyPos(parseFloat(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="text-sm font-mono font-bold text-blue-600 w-16">{jockeyPos.toFixed(1)} cm</span>
          </div>
          <div className="w-px h-8 bg-gray-200 hidden sm:block"></div>
          <div className="flex items-center gap-4 w-full max-w-xs">
            <span className="text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">Known R:</span>
            <input 
              type="range" 
              min="1" max="50" step="1"
              value={knownResistor} 
              onChange={(e) => setKnownResistor(parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <span className="text-sm font-mono font-bold text-orange-600 w-12">{knownResistor} Ω</span>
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
                  ? "The bridge is balanced. Current through galvanometer is zero." 
                  : "Adjust the jockey position to find the balance point (null deflection)."}
              </p>
           </div>
        </div>
        
        <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
           <h3 className="text-sm font-bold text-gray-700 mb-4">Calculations</h3>
           <div className="flex-1 flex flex-col justify-center space-y-4">
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Formula</span>
                 <span className="text-sm font-mono font-bold text-slate-800">X = R × (100 - l₁) / l₁</span>
               </div>
               <div className="flex justify-between items-end">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Calculated X</span>
                 <div className="flex items-center gap-2">
                   {Math.abs(deflection) < 0.5 ? (
                     <span className="text-xl font-mono text-blue-600 font-bold">
                       {(knownResistor * (100 - jockeyPos) / jockeyPos).toFixed(1)} Ω
                     </span>
                   ) : (
                     <span className="text-sm font-medium text-gray-400 italic">Balance bridge first</span>
                   )}
                 </div>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
}
