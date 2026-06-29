import { useState } from "react";
import { Experiment } from "../../types";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function CircuitSim({ experiment }: { experiment: Experiment }) {
  const [voltage, setVoltage] = useState(0);
  const [resistance, setResistance] = useState(10);
  const [isForwardBiased, setIsForwardBiased] = useState(true);
  
  // Simplified diode I-V characteristics
  const calculateCurrent = (v: number) => {
    if (isForwardBiased) {
      if (v < 0.6) return 0; // Below knee voltage
      return Math.pow((v - 0.6) * 10, 2); // Non-linear increase
    } else {
      return 0.001; // Leakage current
    }
  };

  const current = calculateCurrent(voltage);

  // Generate I-V curve data
  const chartData = Array.from({ length: 20 }).map((_, i) => {
    const v = i * 0.05;
    return {
      voltage: parseFloat(v.toFixed(2)),
      current: parseFloat(calculateCurrent(v).toFixed(2))
    };
  });

  return (
    <div className="flex-1 flex flex-col h-full p-6">
      <div className="flex-1 w-full bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col relative overflow-hidden mb-6">
        <div className="absolute top-4 left-4 flex gap-2 z-30">
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">{experiment.category}</div>
          <div className="px-3 py-1 bg-white border border-gray-200 rounded text-xs font-medium shadow-sm text-gray-700">Diode Characteristics</div>
        </div>

        <div className="absolute top-4 right-4 flex gap-2 z-30">
          <button 
            onClick={() => setIsForwardBiased(true)}
            className={`px-3 py-1 text-xs font-medium rounded shadow-sm transition-colors ${isForwardBiased ? "bg-blue-600 text-white border-blue-600" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
          >
            Forward Bias
          </button>
          <button 
            onClick={() => { setIsForwardBiased(false); setVoltage(0); }}
            className={`px-3 py-1 text-xs font-medium rounded shadow-sm transition-colors ${!isForwardBiased ? "bg-blue-600 text-white border-blue-600" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"}`}
          >
            Reverse Bias
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center bg-slate-50 relative">
          <div className="relative w-full max-w-2xl h-64 flex flex-col items-center justify-center">
             
             {/* Circuit Diagram */}
             <svg width="400" height="200" viewBox="0 0 400 200" className="overflow-visible">
                {/* Wires */}
                <path d="M 50 150 L 50 50 L 150 50" fill="none" stroke="#64748b" strokeWidth="2" />
                <path d="M 250 50 L 350 50 L 350 150 L 250 150" fill="none" stroke="#64748b" strokeWidth="2" />
                <path d="M 150 150 L 50 150" fill="none" stroke="#64748b" strokeWidth="2" />
                
                {/* Battery */}
                <line x1="150" y1="130" x2="150" y2="170" stroke="#334155" strokeWidth="2" />
                <line x1="165" y1="140" x2="165" y2="160" stroke="#334155" strokeWidth="4" />
                <line x1="180" y1="130" x2="180" y2="170" stroke="#334155" strokeWidth="2" />
                <line x1="195" y1="140" x2="195" y2="160" stroke="#334155" strokeWidth="4" />
                <line x1="195" y1="150" x2="250" y2="150" stroke="#64748b" strokeWidth="2" />

                {/* Variable Resistor */}
                <path d="M 230 40 L 240 60 L 250 40 L 260 60 L 270 40 L 280 60 L 290 50" fill="none" stroke="#334155" strokeWidth="2" />
                
                {/* Diode */}
                <g transform={isForwardBiased ? "translate(150, 50)" : "translate(150, 50) scale(-1, 1) translate(-100, 0)"}>
                   <path d="M 20 -15 L 20 15 L 80 0 Z" fill={voltage > 0.6 && isForwardBiased ? "#ef4444" : "#cbd5e1"} stroke="#334155" strokeWidth="2" />
                   <line x1="80" y1="-15" x2="80" y2="15" stroke="#334155" strokeWidth="3" />
                </g>
                <line x1="150" y1="50" x2="170" y2="50" stroke="#64748b" strokeWidth="2" />
                <line x1="230" y1="50" x2="250" y2="50" stroke="#64748b" strokeWidth="2" />

                {/* Voltmeter */}
                <circle cx="200" cy="90" r="15" fill="white" stroke="#334155" strokeWidth="2" />
                <text x="200" y="94" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#334155">V</text>
                <path d="M 150 50 L 150 90 L 185 90" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="4 2" />
                <path d="M 250 50 L 250 90 L 215 90" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="4 2" />

                {/* Ammeter */}
                <circle cx="350" cy="100" r="15" fill="white" stroke="#334155" strokeWidth="2" />
                <text x="350" y="104" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#334155">A</text>
                <text x="350" y="125" textAnchor="middle" fontSize="10" fill="#64748b">{current.toFixed(1)} mA</text>
                <text x="200" y="120" textAnchor="middle" fontSize="10" fill="#64748b">{voltage.toFixed(2)} V</text>
             </svg>
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 flex items-center justify-center gap-6 bg-white shrink-0">
          <div className="flex items-center gap-4 min-w-[300px]">
            <span className="text-xs font-semibold text-gray-500 uppercase">Input Voltage:</span>
            <input 
              type="range" 
              min="0" max="1" step="0.05"
              value={voltage} 
              onChange={(e) => setVoltage(parseFloat(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <span className="text-sm font-mono font-bold text-blue-600 w-12">{voltage.toFixed(2)}V</span>
          </div>
        </div>
      </div>

      <div className="h-64 shrink-0 grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
          <h3 className="text-sm font-bold text-gray-700 mb-4">I-V Characteristic Curve</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis 
                  dataKey="voltage" 
                  type="number" 
                  domain={[0, 'auto']} 
                  tick={{ fontSize: 10, fill: '#94a3b8' }}
                  tickFormatter={(val) => val.toFixed(1)}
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
                  formatter={(value: number) => [`${value} mA`, 'Current']}
                  labelFormatter={(label: number) => `${label.toFixed(2)} V`}
                />
                <Line 
                  type="monotone" 
                  dataKey="current" 
                  stroke="#2563eb" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: '#2563eb' }} 
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col shadow-sm">
           <h3 className="text-sm font-bold text-gray-700 mb-4">Telemetry</h3>
           <div className="flex-1 flex flex-col justify-center space-y-4">
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Bias State</span>
                 <span className="text-sm font-bold text-slate-800">{isForwardBiased ? "Forward" : "Reverse"}</span>
               </div>
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Voltage (VF)</span>
                 <span className="text-lg font-mono text-blue-600 font-bold">{voltage.toFixed(2)} <span className="text-xs text-gray-400 font-sans">V</span></span>
               </div>
               <div className="flex justify-between items-end border-b border-gray-100 pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Current (IF)</span>
                 <span className="text-lg font-mono text-orange-600 font-bold">{current.toFixed(2)} <span className="text-xs text-gray-400 font-sans">mA</span></span>
               </div>
               <div className="flex justify-between items-end pb-2">
                 <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Knee Voltage</span>
                 <span className="text-sm font-mono text-slate-500">~0.6 V</span>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
}
