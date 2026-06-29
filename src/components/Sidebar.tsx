import { Experiment } from "../types";
import { cn } from "../lib/utils";
import { Search } from "lucide-react";
import { useState } from "react";

interface SidebarProps {
  experiments: Experiment[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function Sidebar({ experiments, selectedId, onSelect }: SidebarProps) {
  const [search, setSearch] = useState("");

  const filtered = experiments.filter((exp) =>
    exp.title.toLowerCase().includes(search.toLowerCase()) || 
    exp.number.includes(search) ||
    exp.category.toLowerCase().includes(search.toLowerCase())
  );

  const categories = Array.from(new Set(filtered.map(e => e.category)));

  const progress = 14;

  return (
    <aside className="w-72 bg-white border-r border-gray-200 h-full flex flex-col shrink-0">
      <div className="p-6 pb-2">
        <div className="relative mb-4">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search experiments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Experiments</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        {categories.map(category => (
          <nav key={category} className="space-y-1 mb-6">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">{category}</h3>
            {filtered.filter(e => e.category === category).map(exp => {
              const isSelected = selectedId === exp.id;
              return (
                <button
                  key={exp.id}
                  onClick={() => onSelect(exp.id)}
                  className={cn(
                    "w-full text-left flex items-start gap-3 p-2 rounded-md transition-colors",
                    isSelected ? "bg-blue-50 border border-blue-100" : "hover:bg-gray-50 border border-transparent"
                  )}
                >
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5",
                    isSelected ? "border-blue-600 text-blue-600 bg-white" : "border-gray-300 text-gray-400 bg-transparent"
                  )}>
                    {exp.number}
                  </div>
                  <div className="flex flex-col pt-0.5">
                    <p className={cn(
                      "text-sm leading-snug",
                      isSelected ? "font-semibold text-blue-900" : "text-slate-700"
                    )}>
                      {exp.title}
                    </p>
                    {exp.hasSimulation && !isSelected && (
                       <span className="text-[10px] font-medium text-green-600 mt-1">Simulation Available</span>
                    )}
                  </div>
                </button>
              );
            })}
          </nav>
        ))}
        {filtered.length === 0 && (
          <div className="text-sm text-gray-500 text-center py-4">
            No experiments found
          </div>
        )}
      </div>

      <div className="mt-auto p-6 border-t border-gray-100 bg-white">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-gray-500 uppercase">Total Progress</span>
          <span className="text-xs font-bold text-blue-600">{progress}%</span>
        </div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </aside>
  );
}
