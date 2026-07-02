import React from 'react';
import { Book, Cpu, Database, Server, Terminal, ShieldCheck } from 'lucide-react';

const techStack = [
  { name: 'FastAPI', desc: 'High-performance Python backend framework.', icon: Server },
  { name: 'React + Vite', desc: 'Modern frontend tooling for rapid development.', icon: Terminal },
  { name: 'Scikit-Learn', desc: 'Robust industry-standard ML library.', icon: Cpu },
  { name: 'NSL-KDD', desc: 'Benchmark dataset for intrusion detection.', icon: Database },
];

const About = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 py-6 animate-in fade-in duration-700">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-500 rounded-full text-xs font-bold uppercase tracking-widest">
          The Sentinel Project
        </div>
        <h2 className="text-5xl font-black tracking-tight">Securing the <span className="text-blue-500">Next-Gen</span> Network</h2>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          A production-quality Intrusion Detection System built with Explainable Machine Learning and real-time SOC analytics.
        </p>
      </div>

      <div className="card grid grid-cols-1 md:grid-cols-2 gap-8 p-8 border-slate-800">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <Book size={24} className="text-blue-500" />
            Project Thesis
          </h3>
          <p className="text-slate-400 leading-relaxed">
            As cyber attacks become more sophisticated, traditional rule-based IDS fail to detect zero-day vulnerabilities. 
            Sentinel leverages modern Decision Tree ensembles to identify statistical anomalies in network traffic patterns, 
            providing instant classification and risk assessment for security analysts.
          </p>
          <div className="flex gap-4 pt-4">
             <div className="flex flex-col">
               <span className="text-2xl font-bold">76.1%</span>
               <span className="text-xs text-slate-500 uppercase">Avg Accuracy</span>
             </div>
             <div className="w-px h-10 bg-slate-800"></div>
             <div className="flex flex-col">
               <span className="text-2xl font-bold">22k+</span>
               <span className="text-xs text-slate-500 uppercase">Test Records</span>
             </div>
          </div>
        </div>
        <div className="bg-slate-950 rounded-xl p-6 border border-slate-800 flex flex-col justify-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500 font-bold text-xl italic">
              DT
            </div>
            <div>
              <p className="font-bold">Decision Tree Classifier</p>
              <p className="text-xs text-slate-500">Optimized for Gini Impurity reduction</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-500 font-bold text-xl italic">
              SC
            </div>
            <div>
              <p className="font-bold">StandardScaler</p>
              <p className="text-xs text-slate-500">Z-score transformation for features</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {techStack.map((tech, idx) => (
          <div key={idx} className="card p-4 hover:border-blue-500/50 transition-all cursor-default group">
            <tech.icon className="text-slate-500 mb-3 group-hover:text-blue-500 transition-colors" size={24} />
            <h4 className="font-bold text-sm mb-1">{tech.name}</h4>
            <p className="text-xs text-slate-500">{tech.desc}</p>
          </div>
        ))}
      </div>

      <div className="text-center pt-8 border-t border-slate-800">
        <p className="text-slate-500 text-sm">
          Built for Final Year Placement Showcase © 2026 Sentinel Security Labs
        </p>
      </div>
    </div>
  );
};

export default About;
