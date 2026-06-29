import { useState } from "react";
import { Experiment } from "../../types";

export default function MicrometerSim({ experiment }: { experiment: Experiment }) {
  const [reading, setReading] = useState(0); // in mm
  const [objectType, setObjectType] = useState<"none" | "wire" | "ball" | "slide">("none");
  
  const objects = {
    wire: 1.24,
    ball: 5.48,
    slide: 1.05,
  };

  const handleObjectChange = (type: "none" | "wire" | "ball" | "slide") => {
    setObjectType(type);
    if (type !== "none") {
      setReading(objects[type]);
    } else {
      setReading(0);
    }
  };

  const mainScaleReading = Math.floor(reading * 2) / 2; // 0.5mm divisions
  const circularScaleReading = Math.round((reading - mainScaleReading) * 100);
  const totalReading = mainScaleReading + circularScaleReading * 0.01;

  // Visual offsets
  const gap = reading * 20; // 20px per mm
  const rotation = circularScaleReading * (360 / 50); // 50 divisions per rotation

  return (
    <div className="flex-1 flex flex-col h-full p-6">
      <div className="flex-1 w-full bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col relative overflow-hidden mb-6">
        <div className="absolute top-4 left-4 flex gap-2 z-30">
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">{experiment.category}</div>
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
            onClick={() => handleObjectChange("wire")}
            className={`px-3 py-1 text-xs font-medium rounded shadow-sm transition-colors ${objectType === "wire" ? "bg-blue-600 text-white border-blue-600" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
          >
            Thin Wire
          </button>
          <button 
            onClick={() => handleObjectChange("ball")}
            className={`px-3 py-1 text-xs font-medium rounded shadow-sm transition-colors ${objectType === "ball" ? "bg-blue-600 text-white border-blue-600" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
          >
            Steel Ball
          </button>
          <button 
            onClick={() => handleObjectChange("slide")}
            className={`px-3 py-1 text-xs font-medium rounded shadow-sm transition-colors ${objectType === "slide" ? "bg-blue-600 text-white border-blue-600" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
          >
            Glass Slide
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center bg-slate-50 relative">
          <div className="relative w-[600px] h-48 flex items-center justify-center">
             {/* Frame */}
             <div className="absolute left-[50px] w-48 h-32 border-[12px] border-slate-600 rounded-l-[100px] rounded-r-none border-r-0"></div>
             <div className="absolute left-[242px] top-[40px] w-[50px] h-[12px] bg-slate-600"></div>
             
             {/* Anvil */}
             <div className="absolute left-[220px] top-[74px] w-6 h-4 bg-slate-300 border border-slate-400"></div>
             
             {/* Spindle */}
             <div className="absolute top-[74px] h-4 bg-slate-300 border border-slate-400 transition-all duration-300" style={{ left: `${226 + gap}px`, width: `${100 - gap}px` }}></div>
             
             {/* Sleeve / Barrel */}
             <div className="absolute left-[320px] top-[60px] w-32 h-10 bg-slate-200 border border-slate-400 flex items-center overflow-hidden">
                <div className="w-full h-px bg-slate-500 absolute top-1/2 -translate-y-1/2"></div>
                {/* Main scale markings */}
                <div className="relative w-full h-full">
                  {Array.from({ length: 30 }).map((_, i) => (
                    <div 
                      key={`top-${i}`} 
                      className="absolute top-1/2 w-px bg-slate-600"
                      style={{ left: `${i * 10}px`, height: '8px', transform: 'translateY(-100%)' }}
                    ></div>
                  ))}
                  {Array.from({ length: 30 }).map((_, i) => (
                    <div 
                      key={`bottom-${i}`} 
                      className="absolute top-1/2 w-px bg-slate-600"
                      style={{ left: `${5 + i * 10}px`, height: '8px' }}
                    ></div>
                  ))}
                </div>
             </div>
             
             {/* Thimble */}
             <div 
                className="absolute top-[52px] w-24 h-14 bg-slate-300 border border-slate-400 rounded-l transition-all duration-300 flex overflow-hidden shadow-md"
                style={{ left: `${320 + gap}px` }}
             >
                <div className="w-8 h-full border-r border-slate-400 flex flex-col justify-between py-1 relative">
                  {/* Rotating scale approximation */}
                  <div className="w-full h-[200%] absolute top-1/2 -translate-y-1/2 transition-transform duration-300" style={{ transform: `translateY(calc(-50% + ${circularScaleReading}px))` }}>
                     {Array.from({ length: 100 }).map((_, i) => (
                        <div key={`circ-${i}`} className="w-full flex items-center justify-start mb-[2px]">
                           <div className={`h-px bg-slate-600 ${i % 5 === 0 ? 'w-3' : 'w-1.5'}`}></div>
                        </div>
                     ))}
                  </div>
                </div>
                <div className="flex-1 bg-slate-400 flex flex-col justify-between p-1">
                   {Array.from({ length: 12 }).map((_, i) => <div key={`grip-${i}`} className="w-full h-px bg-slate-500"></div>)}
                </div>
             </div>
             
             {/* Ratchet */}
             <div 
                className="absolute top-[58px] w-8 h-10 bg-slate-400 border border-slate-500 rounded-r transition-all duration-300 flex flex-col justify-between p-1"
                style={{ left: `${416 + gap}px` }}
             >
                {Array.from({ length: 8 }).map((_, i) => <div key={`ratch-${i}`} className="w-full h-px bg-slate-500"></div>)}
             </div>

             {/* Object */}
             {objectType !== "none" && (
                <div 
                  className="absolute bg-amber-600 border border-amber-800 shadow-inner flex items-center justify-center text-white text-[8px] font-bold overflow-hidden"
                  style={{ 
                    top: '70px',
                    left: '226px', 
                    width: `${gap}px`, 
                    height: objectType === 'wire' ? '12px' : objectType === 'ball' ? '24px' : '20px',
                    borderRadius: objectType === 'ball' || objectType === 'wire' ? '50%' : '2px',
                    transform: 'translateY(-20%)'
                  }}
                >
                </div>
              )}
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 flex items-center justify-center gap-4 bg-white shrink-0">
          <div className="text-xs text-gray-500 max-w-lg text-center">
             Select an object to measure it using the simulated micrometer screwgauge.
          </div>
        </div>
      </div>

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
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Circular Scale Reading (CSR)</span>
                 <span className="text-lg font-mono text-slate-800">{circularScaleReading} <span className="text-xs text-gray-400">div</span></span>
               </div>
            </div>
            <div className="w-px bg-gray-100"></div>
            <div className="flex-1 flex flex-col justify-center space-y-4">
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Least Count (LC)</span>
                 <span className="text-lg font-mono text-slate-800">0.01 <span className="text-xs text-gray-400">mm</span></span>
               </div>
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Fractional Part (CSR × LC)</span>
                 <span className="text-lg font-mono text-slate-800">{(circularScaleReading * 0.01).toFixed(2)} <span className="text-xs text-gray-400">mm</span></span>
               </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
           <h3 className="text-sm font-bold text-gray-700 mb-4">Final Result</h3>
           <div className="flex-1 flex flex-col items-center justify-center bg-blue-50 border border-blue-100 rounded-xl">
             <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">Total Reading</span>
             <div className="flex items-baseline gap-1">
               <span className="text-4xl font-mono font-bold text-blue-900">{totalReading.toFixed(2)}</span>
               <span className="text-sm font-medium text-blue-600">mm</span>
             </div>
             <div className="mt-4 text-[10px] font-mono text-blue-500 bg-white px-2 py-1 rounded shadow-sm border border-blue-100">
               MSR + (CSR × LC)
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
