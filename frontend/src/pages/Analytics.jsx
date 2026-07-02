import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  LineChart, Line
} from 'recharts';
import { BarChart3, TrendingUp, Info } from 'lucide-react';

const featureImportance = [
  { name: 'src_bytes', value: 85 },
  { name: 'dst_bytes', value: 72 },
  { name: 'count', value: 65 },
  { name: 'srv_serror_rate', value: 58 },
  { name: 'service_http', value: 45 },
  { name: 'flag_SF', value: 40 },
  { name: 'duration', value: 35 },
];

const trendData = [
  { day: 'Mon', DoS: 4000, Probe: 2400, R2L: 2400 },
  { day: 'Tue', DoS: 3000, Probe: 1398, R2L: 2210 },
  { day: 'Wed', DoS: 2000, Probe: 9800, R2L: 2290 },
  { day: 'Thu', DoS: 2780, Probe: 3908, R2L: 2000 },
  { day: 'Fri', DoS: 1890, Probe: 4800, R2L: 2181 },
  { day: 'Sat', DoS: 2390, Probe: 3800, R2L: 2500 },
  { day: 'Sun', DoS: 3490, Probe: 4300, R2L: 2100 },
];

const radarData = [
  { subject: 'Precision', A: 120, B: 110, fullMark: 150 },
  { subject: 'Recall', A: 98, B: 130, fullMark: 150 },
  { subject: 'F1 Score', A: 86, B: 130, fullMark: 150 },
  { subject: 'Accuracy', A: 99, B: 100, fullMark: 150 },
  { subject: 'latency', A: 85, B: 90, fullMark: 150 },
];

const Analytics = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold">Deep Analytics</h2>
        <p className="text-slate-400">Advanced metrics and machine learning model performance.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Feature Importance */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <BarChart3 size={20} className="text-blue-500" />
            Decision Factors (Feature Importance)
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureImportance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} width={100} />
                <Tooltip 
                  cursor={{fill: '#1e293b'}}
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {featureImportance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index < 3 ? '#3b82f6' : '#1e293b'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attack Trends */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <TrendingUp size={20} className="text-red-500" />
            Attack Classification Trends
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="DoS" stroke="#ef4444" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Probe" stroke="#f59e0b" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="R2L" stroke="#3b82f6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Evaluation Radar */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-6">Model Evaluation Metrics</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#1e293b" />
                <PolarAngleAxis dataKey="subject" stroke="#64748b" fontSize={12} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} hide />
                <Radar name="Random Forest" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Radar name="Decision Tree" dataKey="B" stroke="#a855f7" fill="#a855f7" fillOpacity={0.6} />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Info Card */}
        <div className="card flex flex-col justify-center gap-4 bg-gradient-to-br from-blue-600/10 to-transparent border-blue-500/20">
          <div className="p-3 bg-blue-600/20 rounded-xl w-fit">
            <Info size={24} className="text-blue-500" />
          </div>
          <h3 className="text-xl font-bold">Understanding the Metrics</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            The ROC-AUC score indicates the model's ability to distinguish between classes. A score of 0.73 on the NSL-KDD test set suggests robust performance even against novel attack patterns (zero-day exploits).
          </p>
          <div className="pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Model Accuracy</span>
              <span className="text-blue-400 font-bold">76.1%</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full w-[76.1%]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
