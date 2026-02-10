
import React, { useState, useRef, useEffect } from 'react';
import { analyzeImage } from './services/geminiService';
import { AppState } from './types';
import LanguageSelector from './components/LanguageSelector';
import AnalysisDisplay from './components/AnalysisDisplay';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    image: null,
    analyzing: false,
    result: null,
    targetLanguage: 'English',
    error: null,
  });

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setState(prev => ({ 
          ...prev, 
          image: reader.result as string,
          result: null,
          error: null 
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    setIsCameraOpen(true);
    setState(prev => ({ ...prev, image: null, result: null, error: null }));
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' }, 
        audio: false 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setState(prev => ({ ...prev, error: "Camera access denied. Check permissions." }));
      setIsCameraOpen(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraOpen(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setState(prev => ({ ...prev, image: dataUrl }));
        stopCamera();
      }
    }
  };

  const handleAnalyze = async () => {
    if (!state.image) return;
    setState(prev => ({ ...prev, analyzing: true, error: null }));
    try {
      const result = await analyzeImage(state.image, state.targetLanguage);
      setState(prev => ({ ...prev, result, analyzing: false }));
    } catch (err: any) {
      setState(prev => ({ ...prev, analyzing: false, error: err.message }));
    }
  };

  const reset = () => {
    stopCamera();
    setState({
      image: null,
      analyzing: false,
      result: null,
      targetLanguage: 'English',
      error: null,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 selection:bg-blue-100">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-200">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight leading-none uppercase">Algorithm <span className="text-blue-600">Vision</span></h1>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1.5 flex items-center gap-2">
                <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span>
                Backend Instance: app.py (Active)
              </p>
            </div>
          </div>
          {state.image && (
            <button onClick={reset} className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-red-500 transition-all">
              Reset Session
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
              <div className="relative group">
                {!isCameraOpen ? (
                  <div className={`w-full aspect-square rounded-[2rem] border-4 border-dashed flex flex-col items-center justify-center p-2 transition-all ${state.image ? 'border-blue-400 bg-blue-50/20' : 'border-slate-100 bg-slate-50'}`}>
                    {state.image ? (
                      <img src={state.image} alt="Preview" className="w-full h-full object-cover rounded-[1.5rem]" />
                    ) : (
                      <div className="text-center p-6">
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                        <div className="w-16 h-16 bg-white rounded-3xl shadow-lg border border-slate-50 flex items-center justify-center mx-auto mb-4">
                          <svg className="w-8 h-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        </div>
                        <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Load Asset or Drop File</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="w-full aspect-square rounded-[2rem] overflow-hidden bg-black relative border-4 border-blue-400">
                    <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                    <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4">
                      <button onClick={capturePhoto} className="w-14 h-14 bg-white rounded-full border-4 border-blue-600 flex items-center justify-center shadow-xl active:scale-90"><div className="w-10 h-10 bg-blue-600 rounded-full"></div></button>
                      <button onClick={stopCamera} className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white"><svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg></button>
                    </div>
                  </div>
                )}
              </div>

              {!isCameraOpen && !state.image && (
                <button onClick={startCamera} className="w-full py-4 bg-slate-900 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] text-white flex items-center justify-center gap-2 shadow-lg">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /></svg>
                  Direct Camera Capture
                </button>
              )}

              <canvas ref={canvasRef} className="hidden" />
              <LanguageSelector value={state.targetLanguage} onChange={(lang) => setState(prev => ({ ...prev, targetLanguage: lang }))} disabled={state.analyzing} />
              
              <button onClick={handleAnalyze} disabled={!state.image || state.analyzing} className={`w-full py-6 rounded-2xl font-black text-[12px] uppercase tracking-[0.3em] text-white transition-all ${!state.image || state.analyzing ? 'bg-slate-100 text-slate-300' : 'bg-blue-600 hover:bg-slate-900 shadow-xl shadow-blue-100'}`}>
                {state.analyzing ? 'Processing Backend...' : 'Run Algorithms'}
              </button>
              {state.error && <p className="text-center text-[10px] font-black text-red-500 uppercase tracking-widest">{state.error}</p>}
            </div>

            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl space-y-6">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400">Logic Flow</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="text-blue-500 font-black">01</span>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-200">Alpha: OCR Scan</h4>
                    <p className="text-[9px] text-slate-500">Multimodal glyph extraction.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-emerald-500 font-black">02</span>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-slate-200">Beta: Semantic Verification</h4>
                    <p className="text-[9px] text-slate-500">Scene context verification via Gemini.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            {state.analyzing ? (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
                <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-blue-600 animate-spin mb-8"></div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-[0.4em]">Engine Alpha in Progress</h3>
              </div>
            ) : state.result ? (
              <AnalysisDisplay result={state.result} targetLanguage={state.targetLanguage} />
            ) : (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-white rounded-[3rem] border border-slate-200 shadow-sm opacity-60">
                <p className="text-[11px] font-black text-slate-300 uppercase tracking-[0.5em]">Awaiting Data Input</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
