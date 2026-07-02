import React, { useState } from 'react';
import { Activity, Upload, Send, AlertCircle, ShieldCheck, Zap, Info, Search } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const Detection = () => {
  const [activeMode, setActiveMode] = useState('manual'); // 'manual' or 'upload'
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    protocol_type: 'tcp',
    service: 'http',
    flag: 'SF',
    duration: 0,
    src_bytes: 0,
    dst_bytes: 0,
    count: 0,
    srv_count: 0
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleManualPredict = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await axios.post(`${API_BASE_URL}/predict`, formData);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Connection to backend failed. Make sure FastAPI is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const uploadData = new FormData();
    uploadData.append('file', file);

    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await axios.post(`${API_BASE_URL}/upload`, uploadData);
      setResult({ ...response.data, isBatch: true });
    } catch (err) {
      setError(err.response?.data?.detail || "Upload failed. Ensure CSV format matches NSL-KDD.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Intrusion Detection</h2>
          <p className="text-slate-400">Classify network traffic using the Sentinel ML Engine.</p>
        </div>
        <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
          <button 
            onClick={() => setActiveMode('manual')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeMode === 'manual' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400'}`}
          >
            Manual Entry
          </button>
          <button 
            onClick={() => setActiveMode('upload')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeMode === 'upload' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400'}`}
          >
            Bulk Upload
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Input Controls */}
        <div className="lg:col-span-3 space-y-6">
          <div className="card">
            {activeMode === 'manual' ? (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Protocol Type</label>
                  <select 
                    name="protocol_type" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 outline-none focus:border-blue-500"
                    onChange={handleInputChange}
                  >
                    <option value="tcp">TCP</option>
                    <option value="udp">UDP</option>
                    <option value="icmp">ICMP</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Service</label>
                  <select 
                    name="service" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 outline-none focus:border-blue-500"
                    onChange={handleInputChange}
                  >
                    <option value="http">HTTP</option>
                    <option value="private">Private</option>
                    <option value="smtp">SMTP</option>
                    <option value="domain_u">Domain_U</option>
                    <option value="ftp_data">FTP_Data</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Duration (seconds)</label>
                  <input 
                    name="duration" type="number" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 outline-none focus:border-blue-500"
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Flag</label>
                  <select 
                    name="flag" 
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 outline-none focus:border-blue-500"
                    onChange={handleInputChange}
                  >
                    <option value="SF">SF (Normal)</option>
                    <option value="S0">S0 (Sync Error)</option>
                    <option value="REJ">REJ (Rejected)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Source Bytes</label>
                  <input 
                    name="src_bytes" type="number"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 outline-none focus:border-blue-500"
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Destination Bytes</label>
                  <input 
                    name="dst_bytes" type="number"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 outline-none focus:border-blue-500"
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col-span-2 pt-4">
                  <button 
                    onClick={handleManualPredict}
                    disabled={loading}
                    className="w-full btn-primary flex items-center justify-center gap-2 py-3"
                  >
                    {loading ? <Zap size={20} className="animate-spin" /> : <Send size={20} />}
                    {loading ? "Analyzing Traffic..." : "Start Prediction"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-slate-800 rounded-xl bg-slate-950/20">
                <Upload size={48} className="text-slate-600 mb-4" />
                <p className="text-slate-400 mb-6">Drop NSL-KDD Traffic CSV here</p>
                <input 
                  type="file" 
                  id="csvUpload" 
                  className="hidden" 
                  accept=".csv"
                  onChange={handleFileUpload}
                />
                <label 
                  htmlFor="csvUpload"
                  className="bg-slate-800 hover:bg-slate-700 px-6 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer border border-slate-700"
                >
                  Select File
                </label>
              </div>
            )}
          </div>
          
          <div className="card bg-blue-500/5 border-blue-500/20 flex gap-4">
            <Info className="text-blue-500 shrink-0" />
            <p className="text-sm text-slate-400 leading-relaxed">
              The Sentinel Engine uses a Decision Tree classifier trained on 125,000+ records to detect DoS, R2L, U2R, and Probe attacks with an average F1 score of 0.73.
            </p>
          </div>
        </div>

        {/* Results Display */}
        <div className="lg:col-span-2">
          <div className="card h-full flex flex-col items-center justify-center text-center relative overflow-hidden">
            {loading && (
              <div className="absolute inset-0 bg-[#14161f]/80 flex items-center justify-center z-10">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-blue-500 font-medium">Processing Data...</p>
                </div>
              </div>
            )}

            {!result && !error && !loading && (
              <div className="space-y-4">
                <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto opacity-50">
                  <Search size={32} className="text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-400">Waiting for Data</h3>
                <p className="text-sm text-slate-600 px-8">Complete the form or upload a file to begin real-time analysis.</p>
              </div>
            )}

            {error && (
              <div className="space-y-4">
                <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
                  <AlertCircle size={32} className="text-red-500" />
                </div>
                <h3 className="text-lg font-medium text-red-500">Analysis Error</h3>
                <p className="text-sm text-slate-400 px-8">{error}</p>
              </div>
            )}

            {result && !result.isBatch && (
              <div className="w-full space-y-6">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto ${result.prediction === 'Normal' ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                  {result.prediction === 'Normal' ? <ShieldCheck size={48} className="text-green-500" /> : <AlertCircle size={48} className="text-red-500" />}
                </div>
                
                <div>
                  <p className="text-slate-400 text-sm uppercase tracking-wider font-bold">Detection Result</p>
                  <h3 className={`text-4xl font-black mt-2 ${result.prediction === 'Normal' ? 'text-green-500' : 'text-red-500'}`}>
                    {result.prediction.toUpperCase()}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                    <p className="text-xs text-slate-500 uppercase">Confidence</p>
                    <p className="text-xl font-bold text-blue-400">{(result.confidence * 100).toFixed(1)}%</p>
                  </div>
                  <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                    <p className="text-xs text-slate-500 uppercase">Risk Level</p>
                    <p className={`text-xl font-bold ${result.risk === 'High' ? 'text-red-500' : result.risk === 'Medium' ? 'text-yellow-500' : 'text-green-500'}`}>
                      {result.risk}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800 text-left">
                  <p className="text-xs text-slate-500 uppercase mb-2">XAI Explanation</p>
                  <p className="text-sm text-slate-300 italic">"{result.explanation}"</p>
                </div>
              </div>
            )}

            {result && result.isBatch && (
              <div className="w-full space-y-6">
                <h3 className="text-xl font-bold">Batch Results</h3>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <p className="text-3xl font-bold">{result.total}</p>
                  <p className="text-xs text-slate-500 uppercase mt-1">Records Processed</p>
                </div>
                <div className="space-y-2">
                  {/* Summary of batch */}
                  <div className="flex justify-between p-2 bg-red-500/5 text-red-500 rounded text-sm">
                    <span>Potential Intrusions</span>
                    <span className="font-bold">{result.results.filter(r => r.prediction !== 'Normal').length}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-green-500/5 text-green-500 rounded text-sm">
                    <span>Safe Connections</span>
                    <span className="font-bold">{result.results.filter(r => r.prediction === 'Normal').length}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detection;
