import { useState, useEffect, useRef } from "react";
import { Experiment } from "../../types";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Play, Square, RotateCcw } from "lucide-react";

export default function SimplePendulumSim({ experiment }: { experiment: Experiment }) {
  const [length, setLength] = useState(40); // cm
  const [isPlaying, setIsPlaying] = useState(false);
  const [angle, setAngle] = useState(0);
  const [time, setTime] = useState(0);
  const [oscillations, setOscillations] = useState(0);
  const [readings, setReadings] = useState<{ length: number; time25: number; periodSquare: number }[]>([]);
  
  const g = 980; // cm/s^2
  const maxAngle = 0.15; // radians (small angle)
  
  const requestRef = useRef<number>();
  const startTimeRef = useRef<number>(0);
  const lastOscillationRef = useRef<number>(0);

  const calculatePeriod = (l: number) => {
    return 2 * Math.PI * Math.sqrt(l / g);
  };

  const animate = (timestamp: number) => {
    if (!startTimeRef.current) startTimeRef.current = timestamp;
    const elapsed = (timestamp - startTimeRef.current) / 1000; // seconds
    
    // T = 2pi * sqrt(l/g)
    // omega = sqrt(g/l)
    const omega = Math.sqrt(g / length);
    
    // angle = A * cos(omega * t)
    const currentAngle = maxAngle * Math.cos(omega * elapsed);
    setAngle(currentAngle);
    setTime(elapsed);

    // Count oscillations (every time it reaches max angle again)
    const currentOscillations = Math.floor(elapsed / calculatePeriod(length));
    if (currentOscillations > lastOscillationRef.current) {
      setOscillations(currentOscillations);
      lastOscillationRef.current = currentOscillations;
      
      // Auto-stop at 25 oscillations to mimic the practical instructions
      if (currentOscillations >= 25) {
        setIsPlaying(false);
        recordReading(length, elapsed);
        return; // Stop animation
      }
    }

    if (isPlaying) {
      requestRef.current = requestAnimationFrame(animate);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      requestRef.current = requestAnimationFrame(animate);
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, length]);

  const togglePlay = () => {
    if (!isPlaying) {
      if (oscillations >= 25) {
        // Reset timer if we already finished
        resetTimer();
      }
      startTimeRef.current = performance.now() - (time * 1000);
    }
    setIsPlaying(!isPlaying);
  };

  const resetTimer = () => {
    setIsPlaying(false);
    setAngle(maxAngle);
    setTime(0);
    setOscillations(0);
    startTimeRef.current = 0;
    lastOscillationRef.current = 0;
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
  };

  const recordReading = (l: number, t25: number) => {
    // Add small random error
    const error = (Math.random() - 0.5) * 0.1;
    const timeWithErr = t25 + error;
    const period = timeWithErr / 25;
    const periodSquare = period * period;
    
    if (!readings.find(r => r.length === l)) {
      setReadings([...readings, {
        length: l,
        time25: parseFloat(timeWithErr.toFixed(2)),
        periodSquare: parseFloat(periodSquare.toFixed(4))
      }].sort((a, b) => a.length - b.length));
    }
  };

  const clearReadings = () => setReadings([]);

  // Calculate coordinates for drawing the pendulum
  const pivotX = 150;
  const pivotY = 20;
  const pendulumPxLength = length * 3; // scale for drawing
  const bobX = pivotX + pendulumPxLength * Math.sin(angle);
  const bobY = pivotY + pendulumPxLength * Math.cos(angle);

  return (
    <div className="flex-1 flex flex-col h-full p-6">
      {/* Top: Interactive Simulation Canvas */}
      <div className="flex-1 w-full bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col relative overflow-hidden mb-6">
        <div className="absolute top-4 left-4 flex gap-2 z-30">
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">{experiment.category}</div>
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">Simple Pendulum</div>
        </div>
        
        <div className="flex-1 flex items-center justify-center bg-slate-50 relative">
          <div className="relative w-full max-w-sm h-64 flex justify-center mt-12">
            {/* Stand */}
            <div className="absolute top-0 left-[50%] -translate-x-[50%] w-32 h-2 bg-gray-300 border border-gray-400 z-10 shadow-sm"></div>
            
            {/* SVG for Pendulum */}
            <svg className="absolute top-0 left-0 w-full h-full z-10 overflow-visible" viewBox="0 0 300 300">
              {/* String */}
              <line 
                x1={pivotX} y1={pivotY} 
                x2={bobX} y2={bobY} 
                stroke="#94a3b8" strokeWidth="2" 
              />
              {/* Bob */}
              <circle 
                cx={bobX} cy={bobY} 
                r="12" 
                fill="#3b82f6" stroke="#2563eb" strokeWidth="2"
                className="shadow-md drop-shadow-md"
              />
              {/* Pivot point */}
              <circle cx={pivotX} cy={pivotY} r="4" fill="#334155" />
            </svg>
            
            {/* Length indicator */}
            <div className="absolute left-[30%] top-4 flex flex-col items-end opacity-50" style={{ height: `${pendulumPxLength}px` }}>
               <div className="w-4 border-t border-dashed border-gray-500"></div>
               <div className="flex-1 border-r border-dashed border-gray-500 mr-2 flex items-center pr-2">
                 <span className="text-xs font-mono text-gray-500">{length} cm</span>
               </div>
               <div className="w-4 border-t border-dashed border-gray-500"></div>
            </div>
          </div>
        </div>

        {/* Simulation Controls Overlay */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-center gap-6 bg-white shrink-0">
          <div className="flex items-center gap-4 min-w-[200px]">
             <div className="text-center">
                <div className="text-[10px] text-gray-400 uppercase font-semibold">Time (s)</div>
                <div className="font-mono text-lg text-gray-800 leading-none">{time.toFixed(1)}</div>
             </div>
             <div className="w-px h-6 bg-gray-200"></div>
             <div className="text-center">
                <div className="text-[10px] text-gray-400 uppercase font-semibold">Oscillations</div>
                <div className="font-mono text-lg text-blue-600 font-bold leading-none">{oscillations}/25</div>
             </div>
          </div>
          
          <div className="w-px h-8 bg-gray-200 mx-2"></div>
          
          <div className="flex items-center gap-4 min-w-[250px]">
            <span className="text-xs font-semibold text-gray-500 uppercase">Length:</span>
            <input 
              type="range" 
              min="20" max="100" step="5"
              value={length} 
              onChange={(e) => {
                setLength(parseInt(e.target.value));
                resetTimer();
              }}
              disabled={isPlaying}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="text-sm font-mono font-bold text-blue-600 w-12">{length}cm</span>
          </div>
          
          <div className="w-px h-8 bg-gray-200 mx-2"></div>
          
          <div className="flex gap-2">
             <button 
               onClick={togglePlay}
               className={`p-2 rounded-md shadow-sm transition-colors ${isPlaying ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-green-50 text-green-600 border border-green-200'}`}
               title={isPlaying ? "Stop" : "Play"}
             >
               {isPlaying ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
             </button>
             
             <button 
               onClick={resetTimer}
               className="p-2 rounded-md border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
               title="Reset"
               disabled={isPlaying}
             >
               <RotateCcw className="w-4 h-4" />
             </button>
          </div>
        </div>
      </div>

      {/* Bottom: Data Visualization Panel */}
      <div className="h-64 shrink-0 grid grid-cols-3 gap-6">
        {/* Graph Card */}
        <div className="col-span-2 bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-700">T² vs Length (l)</h3>
            <div className="flex gap-2">
               <span className="flex items-center gap-1.5 text-[10px] font-medium text-gray-400"><div className="w-2 h-2 rounded-full bg-blue-500"></div> T² (s²)</span>
            </div>
          </div>
          <div className="flex-1 min-h-0">
            {readings.length >= 2 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={readings} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis 
                    dataKey="length" 
                    type="number" 
                    domain={[0, 'auto']} 
                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                    tickFormatter={(val) => val.toFixed(0)}
                    axisLine={{ stroke: '#cbd5e1' }}
                    tickLine={false}
                  />
                  <YAxis 
                    domain={[0, 'auto']}
                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                    axisLine={{ stroke: '#cbd5e1' }}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: '#2563eb', fontWeight: 'bold' }}
                    formatter={(value: number) => [`${value} s²`, 'T²']}
                    labelFormatter={(label: number) => `${label} cm`}
                  />
                  <Line 
                    type="linear" 
                    dataKey="periodSquare" 
                    stroke="#2563eb" 
                    strokeWidth={2}
                    dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#2563eb' }} 
                    activeDot={{ r: 6, fill: '#2563eb' }} 
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-gray-400 font-medium bg-gray-50 rounded border border-dashed border-gray-200">
                Record at least 2 data points
              </div>
            )}
          </div>
        </div>
        
        {/* Data Points Card */}
        <div className="bg-white rounded-2xl border border-gray-200 flex flex-col shadow-sm overflow-hidden relative">
           <div className="p-4 border-b border-gray-100 flex items-center justify-between">
             <h3 className="text-sm font-bold text-gray-700">Telemetry</h3>
             <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{readings.length} pts</span>
           </div>
           <div className="flex-1 overflow-y-auto">
             <table className="w-full text-left border-collapse">
               <thead className="bg-gray-50 sticky top-0">
                 <tr>
                   <th className="px-4 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-200">Len (cm)</th>
                   <th className="px-4 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-200">t₂₅ (s)</th>
                   <th className="px-4 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-200 text-right">T² (s²)</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {readings.map((r, i) => (
                   <tr key={i} className="hover:bg-blue-50/50 transition-colors">
                     <td className="px-4 py-2.5 text-xs font-mono text-gray-600">{r.length}</td>
                     <td className="px-4 py-2.5 text-xs font-mono text-gray-600">{r.time25.toFixed(2)}</td>
                     <td className="px-4 py-2.5 text-xs font-mono font-bold text-blue-600 text-right">{r.periodSquare.toFixed(4)}</td>
                   </tr>
                 ))}
                 {readings.length === 0 && (
                   <tr>
                     <td colSpan={3} className="px-4 py-8 text-center text-xs text-gray-400 italic">No data recorded</td>
                   </tr>
                 )}
               </tbody>
             </table>
           </div>
           {readings.length > 0 && (
             <div className="absolute bottom-2 right-2">
               <button onClick={clearReadings} className="px-2 py-1 bg-red-50 text-red-600 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-red-100 transition-colors">Clear</button>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
