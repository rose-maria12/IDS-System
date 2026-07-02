import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { Shield, Target, AlertTriangle, CheckCircle2, TrendingUp, Zap, Activity } from 'lucide-react';

const stats = [
  { label: 'Total Analyses', value: '1,248', icon: Shield, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { label: 'Attacks Detected', value: '412', icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-500/10' },
  { label: 'Normal Traffic', value: '836', icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/10' },
  { label: 'Avg Confidence', value: '94.2%', icon: Target, color: 'text-purple-500', bg: 'bg-purple-500/10' },
];

const trafficData = [
  { time: '10:00', total: 45, attack: 12 },
  { time: '11:00', total: 52, attack: 8 },
  { time: '12:00', total: 48, attack: 15 },
  { time: '13:00', total: 61, attack: 22 },
  { time: '14:00', total: 55, attack: 10 },
  { time: '15:00', total: 67, attack: 18 },
  { time: '16:00', total: 58, attack: 14 },
];

const attackDistribution = [
  { name: 'DoS', value: 45, color: '#ef4444' },
  { name: 'Probe', value: 25, color: '#f59e0b' },
  { name: 'R2L', value: 20, color: '#3b82f6' },
  { name: 'U2R', value: 10, color: '#a855f7' },
];

const Dashboard = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Info */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">Threat Overview</h2>
          <p className="text-slate-400 mt-1">Real-time network traffic analysis and threat classification.</p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg flex items-center gap-2">
            <Zap size={16} className="text-yellow-500" />
            <span className="text-sm font-medium">Real-time Feed: ON</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon size={24} className={stat.color} />
              </div>
              <span className="text-xs text-green-500 flex items-center gap-1 font-medium bg-green-500/10 px-2 py-1 rounded">
                <TrendingUp size={12} /> +12%
              </span>
            </div>
            <p className="text-slate-400 text-sm">{stat.label}</p>
            <h3 className="text-3xl font-bold mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Activity size={20} className="text-blue-500" />
            Network Traffic Activity
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAttack" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="total" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTotal)" />
                <Area type="monotone" dataKey="attack" stroke="#ef4444" fillOpacity={1} fill="url(#colorAttack)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Target size={20} className="text-blue-500" />
            Attack Distribution
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={attackDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {attackDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {attackDistribution.map((entry, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
                  <span className="text-slate-400">{entry.name}</span>
                </div>
                <span className="font-semibold">{entry.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
