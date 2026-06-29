import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ExperimentView from "./components/ExperimentView";
import { experiments } from "./data";
import { Menu } from "lucide-react";

export default function App() {
  const [selectedId, setSelectedId] = useState(experiments[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const selectedExperiment = experiments.find((e) => e.id === selectedId) || experiments[0];

  return (
    <div className="flex flex-col h-screen w-full bg-gray-50 text-slate-900 font-sans overflow-hidden">
      {/* Header */}
      <header className="h-16 px-6 lg:px-8 flex items-center justify-between bg-white border-b border-gray-200 shrink-0 z-20">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 -ml-2 bg-gray-100 rounded-md text-gray-600 hover:text-gray-900"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">P</div>
          <h1 className="text-lg font-semibold tracking-tight hidden sm:block">LabCompanion <span className="text-gray-400 font-normal ml-2">v2.4</span></h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex gap-1">
            <div className="w-2 h-2 rounded-full bg-blue-600"></div>
            <div className="w-2 h-2 rounded-full bg-blue-200"></div>
            <div className="w-2 h-2 rounded-full bg-blue-200"></div>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">Export Report</button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/20 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`
          absolute lg:static inset-y-0 left-0 z-30 transform transition-transform duration-300 ease-in-out lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <Sidebar 
            experiments={experiments} 
            selectedId={selectedId} 
            onSelect={(id) => {
              setSelectedId(id);
              setSidebarOpen(false);
            }} 
          />
        </div>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0 bg-gray-50 overflow-hidden">
          <ExperimentView experiment={selectedExperiment} />
        </main>
      </div>
    </div>
  );
}
