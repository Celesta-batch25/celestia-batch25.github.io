import { useState } from "react";
import { Experiment } from "../../types";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Play, Square } from "lucide-react";

export default function BoylesLawSim({ experiment }: { experiment: Experiment }) {
  const [temperature, setTemperature] = useState(25); // Celsius
  const [readings, setReadings] = useState<{ tempC: number; tempK: number; length: number }[]>([]);
  
  const initialLength = 10.0;
  const k = initialLength / 273.15; 
  const currentLength = k * (temperature + 273.15);

  const takeReading = () => {
    const error = (Math.random() - 0.5) * 0.2;
    const measuredLength = parseFloat((currentLength + error).toFixed(2));
    
    if (!readings.find(r => r.tempC === temperature)) {
      setReadings([...readings, {
        tempC: temperature,
        tempK: temperature + 273.15,
        length: measuredLength
      }].sort((a, b) => a.tempC - b.tempC));
    }
  };

  const resetReadings = () => {
    setReadings([]);
    setTemperature(25);
  };

  return (
    <div className="flex-1 flex flex-col h-full p-6">
      {/* Top: Interactive Simulation Canvas */}
      <div className="flex-1 w-full bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col relative overflow-hidden mb-6">
        <div className="absolute top-4 left-4 flex gap-2 z-30">
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">{experiment.category}</div>
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">Charles's Law</div>
        </div>
        
        <div className="flex-1 flex items-center justify-center bg-slate-50">
          <div className="relative flex flex-col items-center">
            {/* Visualizer for Charles's Law */}
            <div className="w-48 h-64 border-4 border-gray-300 rounded-lg flex flex-col items-center justify-end bg-white shadow-lg relative overflow-hidden">
               {/* Water */}
               <div className="w-full bg-blue-100 absolute bottom-0 flex items-end justify-center transition-all duration-300" style={{ height: '70%' }}>
                  <div className="w-full h-full bg-gradient-to-t from-blue-200 to-transparent opacity-50"></div>
                  {temperature > 60 && (
                    <div className="absolute bottom-0 w-full h-full flex justify-around items-end opacity-40">
                      <div className="w-1 h-10 bg-white rounded-full animate-bounce"></div>
                      <div className="w-1 h-16 bg-white rounded-full animate-bounce" style={{ animationDelay: '100ms' }}></div>
                      <div className="w-1 h-12 bg-white rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></div>
                    </div>
                  )}
               </div>
               
               {/* Tube */}
               <div className="w-6 h-56 border-2 border-gray-400 bg-white/80 rounded-t-sm absolute bottom-4 flex flex-col items-center z-10">
                 {/* Air */}
                 <div className="w-full bg-amber-50/50 absolute bottom-0 transition-all duration-300" style={{ height: `${currentLength * 3}px` }}></div>
                 {/* Mercury Index */}
                 <div className="w-full h-2 bg-slate-700 absolute transition-all duration-300" style={{ bottom: `${currentLength * 3}px` }}></div>
               </div>

               {/* Thermometer */}
               <div className="absolute left-6 bottom-8 w-3 h-40 bg-white border border-gray-300 rounded-full flex flex-col items-center justify-end pb-1 z-10">
                 <div className="w-1.5 bg-red-500 rounded-full transition-all duration-300" style={{ height: `${(temperature/100)*100}%`, minHeight: '10%' }}></div>
               </div>
               <div className="absolute left-5 bottom-4 w-5 h-5 bg-red-500 rounded-full z-10 border border-gray-300"></div>

            </div>
            
            {/* Heater */}
            <div className="w-64 h-4 bg-gray-200 rounded-full mt-2 shadow-inner overflow-hidden flex justify-center">
               <div className={`h-full transition-all duration-500 ${temperature > 30 ? 'bg-orange-500 w-32' : 'bg-gray-400 w-16'}`}></div>
            </div>
            <p className="mt-4 text-xs font-medium text-gray-400 italic">Constant Pressure Gas Apparatus</p>
          </div>
        </div>

        {/* Simulation Controls Overlay */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-center gap-6 bg-white shrink-0">
          <div className="flex items-center gap-4 min-w-[300px]">
            <span className="text-xs font-semibold text-gray-500 uppercase">Temp:</span>
            <input 
              type="range" 
              min="0" max="100" step="5"
              value={temperature} 
              onChange={(e) => setTemperature(parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="text-sm font-mono font-bold text-blue-600 w-12">{temperature}°C</span>
          </div>
          
          <div className="w-px h-8 bg-gray-200 mx-2"></div>
          
          <button 
            onClick={takeReading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium shadow-md shadow-blue-200 hover:bg-blue-700 transition-colors"
          >
            Record Reading
          </button>
          
          <button 
            onClick={resetReadings}
            className="p-2 rounded-md border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
            title="Reset"
          >
            <Square className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom: Data Visualization Panel */}
      <div className="h-64 shrink-0 grid grid-cols-3 gap-6">
        {/* Graph Card */}
        <div className="col-span-2 bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-700">Volume vs Temperature (l vs T)</h3>
            <div className="flex gap-2">
               <span className="flex items-center gap-1.5 text-[10px] font-medium text-gray-400"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Length (cm)</span>
            </div>
          </div>
          <div className="flex-1 min-h-0">
            {readings.length >= 2 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={readings} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis 
                    dataKey="tempK" 
                    type="number" 
                    domain={['auto', 'auto']} 
                    tick={{ fontSize: 10, fill: '#94a3b8' }}
                    tickFormatter={(val) => val.toFixed(0)}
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
                    formatter={(value: number) => [`${value} cm`, 'Length']}
                    labelFormatter={(label: number) => `${label.toFixed(2)} K`}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="length" 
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
        <div className="bg-white rounded-2xl border border-gray-200 flex flex-col shadow-sm overflow-hidden">
           <div className="p-4 border-b border-gray-100 flex items-center justify-between">
             <h3 className="text-sm font-bold text-gray-700">Telemetry</h3>
             <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{readings.length} pts</span>
           </div>
           <div className="flex-1 overflow-y-auto">
             <table className="w-full text-left border-collapse">
               <thead className="bg-gray-50 sticky top-0">
                 <tr>
                   <th className="px-4 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-200">Temp (K)</th>
                   <th className="px-4 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-200 text-right">Length (cm)</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {readings.map((r, i) => (
                   <tr key={i} className="hover:bg-blue-50/50 transition-colors">
                     <td className="px-4 py-2.5 text-xs font-mono text-gray-600">{r.tempK.toFixed(2)}</td>
                     <td className="px-4 py-2.5 text-xs font-mono font-bold text-blue-600 text-right">{r.length.toFixed(2)}</td>
                   </tr>
                 ))}
                 {readings.length === 0 && (
                   <tr>
                     <td colSpan={2} className="px-4 py-8 text-center text-xs text-gray-400 italic">No data recorded</td>
                   </tr>
                 )}
               </tbody>
             </table>
           </div>
        </div>
      </div>
    </div>
  );
}
