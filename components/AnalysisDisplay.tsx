
import React from 'react';
import { AnalysisResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
  result: AnalysisResult;
  targetLanguage: string;
}

const AnalysisDisplay: React.FC<Props> = ({ result, targetLanguage }) => {
  const chartData = [
    { name: 'OCR ALPHA', score: result.confidenceScores.engineAlpha, color: '#3b82f6' },
    { name: 'CONTEXT BETA', score: result.confidenceScores.engineBeta, color: '#10b981' },
    { name: 'DETECTION ACC', score: result.languageDetectionAccuracy, color: '#8b5cf6' }
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Accuracy Section */}
      <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-200/20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Algorithm Accuracy</h3>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter mt-1">Metrics Report</h2>
          </div>
          <div className="text-right">
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Global Confidence</span>
             <span className="text-5xl font-black text-blue-600 tracking-tighter">
               {Math.round(result.languageDetectionAccuracy)}%
             </span>
          </div>
        </div>
        
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 40, right: 40, top: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} />
              <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="score" radius={[0, 10, 10, 0]} barSize={24}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Visual Scene Description */}
      <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-200/20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Visual Scene Analysis</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Original Context</span>
            <p className="text-slate-700 leading-relaxed font-medium bg-slate-50 p-6 rounded-2xl border border-slate-100">
              {result.imageDescription}
            </p>
          </div>
          <div className="space-y-3">
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block">Localized Narrative ({targetLanguage})</span>
            <p className="text-slate-900 leading-relaxed font-bold italic bg-blue-50/30 p-6 rounded-2xl border border-blue-100">
              {result.translatedDescription || "Translating visual context..."}
            </p>
          </div>
        </div>
      </div>

      {/* Transcription Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3 px-4">
            <div className="w-2 h-2 bg-slate-300 rounded-full"></div>
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Extracted Text (OCR)</h4>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 min-h-[250px] shadow-sm text-slate-800 text-sm leading-relaxed font-medium">
             {result.ocrText || "No readable text detected in asset."}
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-3 px-4">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em]">Transcript Output ({targetLanguage})</h4>
          </div>
          <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl min-h-[250px] text-white text-sm leading-relaxed font-bold italic border border-white/5">
             {result.translatedText || "Generating transcription..."}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisDisplay;
