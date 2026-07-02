import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  BarChart3, 
  Info, 
  Search, 
  Bell, 
  User,
  Activity,
  Zap,
  Lock,
  Globe
} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Detection from './pages/Detection';
import Analytics from './pages/Analytics';
import About from './pages/About';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'detection': return <Detection />;
      case 'analytics': return <Analytics />;
      case 'about': return <About />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0a0b10] text-[#f8fafc] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <ShieldAlert size={24} className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Sentinel <span className="text-blue-500">NIDS</span></h1>
        </div>

        <nav className="flex-1 px-4 mt-4">
          <div 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </div>
          <div 
            className={`nav-item ${activeTab === 'detection' ? 'active' : ''}`}
            onClick={() => setActiveTab('detection')}
          >
            <Activity size={20} />
            <span>Detection</span>
          </div>
          <div 
            className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <BarChart3 size={20} />
            <span>Analytics</span>
          </div>
          <div 
            className={`nav-item ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => setActiveTab('about')}
          >
            <Info size={20} />
            <span>About Project</span>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-900/50 p-4 rounded-xl text-sm text-slate-400">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>System Operational</span>
            </div>
            <p className="text-xs">v1.0.0-Stable</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-[#0a0b10]/50 backdrop-blur-md">
          <div className="flex items-center gap-4 bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-800 w-96">
            <Search size={18} className="text-slate-500" />
            <input 
              type="text" 
              placeholder="Search threat activity..." 
              className="bg-transparent border-none outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="relative">
              <Bell size={20} className="text-slate-400 cursor-pointer hover:text-white" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0a0b10]"></span>
            </div>
            <div className="flex items-center gap-3 border-l border-slate-800 pl-6 cursor-pointer">
              <div className="text-right">
                <p className="text-sm font-medium">SecAnalyst-01</p>
                <p className="text-xs text-slate-500">Tier 3 Responder</p>
              </div>
              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
