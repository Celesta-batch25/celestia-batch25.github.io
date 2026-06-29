import { useState } from "react";
import { Experiment } from "../../types";

export default function LogicGateSim({ experiment }: { experiment: Experiment }) {
  const [gateType, setGateType] = useState<"AND" | "OR" | "NOT" | "NAND" | "NOR">("AND");
  const [inputA, setInputA] = useState(0);
  const [inputB, setInputB] = useState(0);

  const calculateOutput = () => {
    switch(gateType) {
      case "AND": return inputA && inputB;
      case "OR": return inputA || inputB;
      case "NOT": return inputA ? 0 : 1;
      case "NAND": return !(inputA && inputB) ? 1 : 0;
      case "NOR": return !(inputA || inputB) ? 1 : 0;
      default: return 0;
    }
  };

  const output = calculateOutput();

  const renderGateSVG = () => {
    switch(gateType) {
      case "AND":
        return <path d="M 20 20 L 50 20 A 30 30 0 0 1 80 50 A 30 30 0 0 1 50 80 L 20 80 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />;
      case "OR":
        return <path d="M 20 20 Q 40 50 20 80 L 40 80 Q 80 80 80 50 Q 80 20 40 20 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />;
      case "NOT":
        return (
          <>
            <polygon points="20,20 70,50 20,80" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
            <circle cx="75" cy="50" r="5" fill="white" stroke="#475569" strokeWidth="3" />
          </>
        );
      case "NAND":
        return (
          <>
            <path d="M 20 20 L 45 20 A 30 30 0 0 1 75 50 A 30 30 0 0 1 45 80 L 20 80 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
            <circle cx="80" cy="50" r="5" fill="white" stroke="#475569" strokeWidth="3" />
          </>
        );
      case "NOR":
        return (
          <>
            <path d="M 20 20 Q 40 50 20 80 L 40 80 Q 75 80 75 50 Q 75 20 40 20 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
            <circle cx="80" cy="50" r="5" fill="white" stroke="#475569" strokeWidth="3" />
          </>
        );
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full p-6">
      <div className="flex-1 w-full bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col relative overflow-hidden mb-6">
        <div className="absolute top-4 left-4 flex gap-2 z-30">
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">{experiment.category}</div>
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">Logic Gates</div>
        </div>

        <div className="absolute top-4 right-4 flex gap-2 z-30">
          {["AND", "OR", "NOT", "NAND", "NOR"].map(type => (
            <button 
              key={type}
              onClick={() => { setGateType(type as any); setInputA(0); setInputB(0); }}
              className={`px-3 py-1 text-xs font-medium rounded shadow-sm transition-colors ${gateType === type ? "bg-blue-600 text-white border-blue-600" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="flex-1 flex items-center justify-center bg-slate-50 relative p-8">
          <div className="relative w-full max-w-2xl h-64 flex flex-col items-center justify-center">
            <svg viewBox="0 0 300 150" className="w-full max-w-md drop-shadow-xl overflow-visible">
               {/* Inputs */}
               <line x1="10" y1="50" x2="120" y2="50" stroke={inputA ? "#ef4444" : "#94a3b8"} strokeWidth="4" className="transition-colors duration-300" />
               {gateType !== "NOT" && (
                 <line x1="10" y1="100" x2="120" y2="100" stroke={inputB ? "#ef4444" : "#94a3b8"} strokeWidth="4" className="transition-colors duration-300" />
               )}
               
               {/* Gate */}
               <g transform="translate(100, 25)">
                 {renderGateSVG()}
               </g>

               {/* Output */}
               <line x1="185" y1="75" x2="250" y2="75" stroke={output ? "#3b82f6" : "#94a3b8"} strokeWidth="4" className="transition-colors duration-300" />
               
               {/* LED */}
               <circle cx="270" cy="75" r="20" fill={output ? "#3b82f6" : "#cbd5e1"} stroke="#475569" strokeWidth="3" className="transition-colors duration-300 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
               {output ? (
                 <circle cx="270" cy="75" r="10" fill="white" opacity="0.6" />
               ) : null}
            </svg>
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 flex items-center justify-center gap-12 bg-white shrink-0">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Input A</span>
            <button 
              onClick={() => setInputA(inputA ? 0 : 1)}
              className={`w-16 h-16 rounded-full font-mono text-2xl font-bold transition-all shadow-md ${inputA ? 'bg-red-500 text-white shadow-red-200' : 'bg-gray-200 text-gray-500 border-2 border-gray-300'}`}
            >
              {inputA}
            </button>
          </div>
          
          {gateType !== "NOT" && (
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Input B</span>
              <button 
                onClick={() => setInputB(inputB ? 0 : 1)}
                className={`w-16 h-16 rounded-full font-mono text-2xl font-bold transition-all shadow-md ${inputB ? 'bg-red-500 text-white shadow-red-200' : 'bg-gray-200 text-gray-500 border-2 border-gray-300'}`}
              >
                {inputB}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="h-64 shrink-0 grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
           <h3 className="text-sm font-bold text-gray-700 mb-4">Truth Table: {gateType}</h3>
           <div className="flex-1 overflow-y-auto">
             <table className="w-full text-center border-collapse">
               <thead className="bg-gray-50">
                 <tr>
                   <th className="px-4 py-2 text-xs font-bold text-gray-500 border border-gray-200">A</th>
                   {gateType !== "NOT" && <th className="px-4 py-2 text-xs font-bold text-gray-500 border border-gray-200">B</th>}
                   <th className="px-4 py-2 text-xs font-bold text-blue-600 border border-gray-200 bg-blue-50/50">OUT</th>
                 </tr>
               </thead>
               <tbody>
                 {gateType === "NOT" ? (
                   <>
                     <tr className={inputA === 0 ? 'bg-blue-50 border-2 border-blue-400' : ''}>
                       <td className="px-4 py-2 font-mono font-medium border border-gray-200">0</td>
                       <td className="px-4 py-2 font-mono font-bold text-blue-600 border border-gray-200">1</td>
                     </tr>
                     <tr className={inputA === 1 ? 'bg-blue-50 border-2 border-blue-400' : ''}>
                       <td className="px-4 py-2 font-mono font-medium border border-gray-200">1</td>
                       <td className="px-4 py-2 font-mono font-bold text-blue-600 border border-gray-200">0</td>
                     </tr>
                   </>
                 ) : (
                   [
                     [0,0], [0,1], [1,0], [1,1]
                   ].map(([a,b], i) => {
                     const isCurrent = inputA === a && inputB === b;
                     
                     let out = 0;
                     if(gateType==="AND") out = a&&b;
                     if(gateType==="OR") out = a||b;
                     if(gateType==="NAND") out = !(a&&b)?1:0;
                     if(gateType==="NOR") out = !(a||b)?1:0;

                     return (
                       <tr key={i} className={isCurrent ? 'bg-blue-50 border-2 border-blue-400' : ''}>
                         <td className="px-4 py-2 font-mono font-medium border border-gray-200">{a}</td>
                         <td className="px-4 py-2 font-mono font-medium border border-gray-200">{b}</td>
                         <td className="px-4 py-2 font-mono font-bold text-blue-600 border border-gray-200">{out}</td>
                       </tr>
                     );
                   })
                 )}
               </tbody>
             </table>
           </div>
        </div>
        
        <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
           <h3 className="text-sm font-bold text-gray-700 mb-4">Boolean Expression</h3>
           <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 rounded-xl border border-slate-200">
             <div className="text-4xl font-mono font-bold text-slate-700">
               {gateType === "AND" && "Y = A · B"}
               {gateType === "OR" && "Y = A + B"}
               {gateType === "NOT" && "Y = A'"}
               {gateType === "NAND" && "Y = (A · B)'"}
               {gateType === "NOR" && "Y = (A + B)'"}
             </div>
             <p className="mt-4 text-xs font-medium text-slate-500">Output is {output ? "HIGH (1)" : "LOW (0)"}</p>
           </div>
        </div>
      </div>
    </div>
  );
}
