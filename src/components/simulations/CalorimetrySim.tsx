import { useState, useEffect } from "react";
import { Experiment } from "../../types";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Play, Square, RotateCcw } from "lucide-react";

export default function CalorimetrySim({ experiment }: { experiment: Experiment }) {
  const [time, setTime] = useState(0);
  const [temperature, setTemperature] = useState(25);
  const [isPlaying, setIsPlaying] = useState(false);
  const [data, setData] = useState<{time: number, temp: number}[]>([{time: 0, temp: 25}]);

  const isCooling = experiment.id === "26"; // Method of cooling
  const targetTemp = isCooling ? 25 : 80;
  const initialTemp = isCooling ? 80 : 25;

  useEffect(() => {
    setTemperature(initialTemp);
    setData([{time: 0, temp: initialTemp}]);
    setTime(0);
    setIsPlaying(false);
  }, [experiment.id, initialTemp]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && time < 60) {
      interval = setInterval(() => {
        setTime(t => {
          const newTime = t + 1;
          // Newton's law of cooling / heating approximation
          const k = 0.05;
          const newTemp = targetTemp + (initialTemp - targetTemp) * Math.exp(-k * newTime);
          
          setTemperature(newTemp);
          setData(prev => [...prev, { time: newTime, temp: parseFloat(newTemp.toFixed(1)) }]);
          
          if (newTime >= 60) setIsPlaying(false);
          return newTime;
        });
      }, 500); // 500ms real time = 1s sim time
    }
    return () => clearInterval(interval);
  }, [isPlaying, time, initialTemp, targetTemp]);

  return (
    <div className="flex-1 flex flex-col h-full p-6">
      <div className="flex-1 w-full bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col relative overflow-hidden mb-6">
        <div className="absolute top-4 left-4 flex gap-2 z-30">
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">{experiment.category}</div>
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">Calorimetry</div>
        </div>

        <div className="flex-1 flex items-center justify-center bg-slate-50 relative">
          <div className="relative w-64 h-64 flex flex-col items-center justify-end pb-8">
            {/* Thermometer */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-12 w-4 h-48 bg-white border border-gray-300 rounded-full flex flex-col items-center justify-end pb-1 z-20">
               <div 
                 className="w-2 bg-red-500 rounded-full transition-all duration-300"
                 style={{ height: `${(temperature / 100) * 100}%`, minHeight: '10%' }}
               ></div>
            </div>
            
            {/* Calorimeter / Beaker */}
            <div className="absolute bottom-4 w-32 h-32 border-[3px] border-gray-400 bg-gray-100 rounded-b-xl rounded-t-sm z-10 overflow-hidden shadow-inner flex items-end">
               {/* Inner container (copper/alu) */}
               <div className="w-full h-[95%] mx-1 mb-1 bg-orange-100/30 border border-orange-300 rounded-b-lg flex items-end overflow-hidden relative">
                  {/* Liquid */}
                  <div className="w-full h-[70%] bg-blue-200/60 relative">
                     {/* Heat waves if heating */}
                     {!isCooling && isPlaying && temperature > 30 && (
                        <div className="absolute bottom-0 w-full h-full flex justify-around items-end opacity-40">
                          <div className="w-1 h-10 bg-white rounded-full animate-bounce"></div>
                          <div className="w-1 h-16 bg-white rounded-full animate-bounce delay-100"></div>
                          <div className="w-1 h-12 bg-white rounded-full animate-bounce delay-200"></div>
                        </div>
                     )}
                  </div>
               </div>
            </div>
            
            {/* Insulation box */}
            <div className="absolute bottom-0 w-48 h-36 border-4 border-amber-800 bg-amber-700/10 rounded-b-2xl z-0"></div>
            
            {/* Stirrer */}
            <div className="absolute right-12 bottom-8 w-1 h-40 bg-gray-400 z-20">
               <div className="absolute bottom-2 -left-2 w-5 h-1 bg-gray-400"></div>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 flex items-center justify-center gap-6 bg-white shrink-0">
          <div className="text-center">
             <div className="text-[10px] text-gray-400 uppercase font-semibold">Time (min)</div>
             <div className="font-mono text-lg text-gray-800 leading-none">{time}</div>
          </div>
          <div className="w-px h-6 bg-gray-200"></div>
          <div className="text-center">
             <div className="text-[10px] text-gray-400 uppercase font-semibold">Temp (°C)</div>
             <div className="font-mono text-lg text-red-600 font-bold leading-none">{temperature.toFixed(1)}</div>
          </div>
          <div className="w-px h-8 bg-gray-200 mx-2"></div>
          
          <div className="flex gap-2">
             <button 
               onClick={() => setIsPlaying(!isPlaying)}
               className={`p-2 rounded-md shadow-sm transition-colors ${isPlaying ? 'bg-amber-50 text-amber-600 border border-amber-200' : 'bg-green-50 text-green-600 border border-green-200'}`}
             >
               {isPlaying ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
             </button>
             <button 
               onClick={() => {
                 setIsPlaying(false);
                 setTime(0);
                 setTemperature(initialTemp);
                 setData([{time: 0, temp: initialTemp}]);
               }}
               className="p-2 rounded-md border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
             >
               <RotateCcw className="w-4 h-4" />
             </button>
          </div>
        </div>
      </div>

      <div className="h-64 shrink-0 grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
          <h3 className="text-sm font-bold text-gray-700 mb-4">Temperature-Time Graph</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis 
                  dataKey="time" 
                  type="number" 
                  domain={[0, 60]} 
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  axisLine={{ stroke: '#cbd5e1' }}
                  tickLine={false}
                />
                <YAxis 
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  axisLine={{ stroke: '#cbd5e1' }}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: number) => [`${value.toFixed(1)} °C`, 'Temperature']}
                  labelFormatter={(label: number) => `${label} min`}
                />
                <Line 
                  type="monotone" 
                  dataKey="temp" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: '#ef4444' }} 
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl border border-gray-200 flex flex-col shadow-sm overflow-hidden">
           <div className="p-4 border-b border-gray-100 flex items-center justify-between">
             <h3 className="text-sm font-bold text-gray-700">Readings</h3>
             <span className="text-[10px] font-bold uppercase tracking-widest text-red-600 bg-red-50 px-2 py-0.5 rounded">{data.length} pts</span>
           </div>
           <div className="flex-1 overflow-y-auto">
             <table className="w-full text-left border-collapse">
               <thead className="bg-gray-50 sticky top-0">
                 <tr>
                   <th className="px-4 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-200">Time (min)</th>
                   <th className="px-4 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-200 text-right">Temp (°C)</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {data.map((r, i) => (
                   <tr key={i} className="hover:bg-red-50/50 transition-colors">
                     <td className="px-4 py-1.5 text-xs font-mono text-gray-600">{r.time}</td>
                     <td className="px-4 py-1.5 text-xs font-mono font-bold text-red-600 text-right">{r.temp.toFixed(1)}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>
      </div>
    </div>
  );
}
