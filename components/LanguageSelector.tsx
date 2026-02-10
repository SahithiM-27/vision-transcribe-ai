
import React from 'react';
import { SUPPORTED_LANGUAGES } from '../types';

interface Props {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const LanguageSelector: React.FC<Props> = ({ value, onChange, disabled }) => {
  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center justify-between px-1">
        <div className="flex flex-col">
          <label className="text-[12px] font-black uppercase tracking-[0.15em] text-slate-800">Target Transcription</label>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Select Output Dialect</span>
        </div>
        <div className="h-8 w-8 bg-blue-50 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 11.37 9.188 16.503 5 20" />
          </svg>
        </div>
      </div>
      
      <div className="relative group">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full bg-white border-2 border-slate-200 rounded-2xl px-5 py-4 text-sm font-black text-slate-900 appearance-none focus:border-blue-600 focus:ring-8 focus:ring-blue-100 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm group-hover:border-slate-300"
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.name}>
              {lang.name}
            </option>
          ))}
        </select>
        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-blue-600 transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M8 9l4 4 4-4" />
          </svg>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 mt-1">
        {['English', 'Spanish', 'Hindi', 'French'].map(lang => (
          <button
            key={lang}
            onClick={() => onChange(lang)}
            disabled={disabled}
            className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
              value === lang 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            {lang}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;
