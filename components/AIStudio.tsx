
import React, { useState } from 'react';
import { generateLogo, generateProImage, editImageWithPrompt, analyzeMedia, searchGrounding } from '../services/geminiService';

const AIStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'creative' | 'lab' | 'analyze'>('creative');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<{ image?: string; description?: any; analysis?: string; links?: any[] } | null>(null);

  // Creative state
  const [logoPrompt, setLogoPrompt] = useState('');

  // Lab state
  const [proPrompt, setProPrompt] = useState('');
  const [imgSize, setImgSize] = useState<"1K" | "2K" | "4K">("1K");
  const [imgAspect, setImgAspect] = useState("1:1");

  // Analyze state
  const [mediaFile, setMediaFile] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState('');
  const [analyzePrompt, setAnalyzePrompt] = useState('Analyze this luxury item for details and estimated value.');

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMediaType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => setMediaFile(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = async () => {
    if (!mediaFile) return;
    setIsGenerating(true);
    try {
      const analysis = await analyzeMedia(mediaFile, mediaType, analyzePrompt);
      setResult({ analysis: analysis || undefined });
    } catch (e) {
      setResult({ analysis: "Analysis encountered an issue." });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleProGenerate = async () => {
    try {
      // Step 1: Check for API key selection
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio.openSelectKey();
        // Guideline: proceed assuming selection was successful
      }
      
      setIsGenerating(true);
      const img = await generateProImage(proPrompt, imgSize, imgAspect);
      setResult({ image: img || undefined });
    } catch (error: any) {
      console.error("Generation failed:", error);
      // Step 2: If permission denied, reset and prompt again
      if (error.message?.includes("PERMISSION_DENIED") || error.message?.includes("Requested entity was not found")) {
        alert("A paid API key with access to Gemini 3 Pro is required for this model. Please select an authorized project.");
        await (window as any).aistudio.openSelectKey();
      } else {
        alert("An error occurred during high-res generation. Please try again.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGroundingSearch = async (q: string) => {
    setIsGenerating(true);
    const data = await searchGrounding(q);
    setResult({ analysis: data.text, links: data.links });
    setIsGenerating(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif text-rose-900 font-bold mb-4 italic">Seham Intelligence Lab</h2>
        <div className="flex justify-center gap-4 mt-8">
          {['creative', 'lab', 'analyze'].map((t: any) => (
            <button
              key={t}
              onClick={() => { setActiveTab(t); setResult(null); }}
              className={`px-8 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeTab === t ? 'rose-gold-gradient text-white shadow-lg' : 'bg-white text-gray-500 border border-rose-100 hover:bg-rose-50'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          {activeTab === 'creative' && (
            <>
              <div className="bg-white p-8 rounded-3xl border border-rose-100 shadow-xl">
                <h3 className="text-xl font-bold text-rose-900 mb-6 flex items-center gap-2">Brand Identity</h3>
                <textarea
                  value={logoPrompt}
                  onChange={(e) => setLogoPrompt(e.target.value)}
                  placeholder="e.g., Minimalist gold rose..."
                  className="w-full bg-rose-50 border-none rounded-2xl p-4 text-sm mb-4 h-24 text-black focus:ring-1 focus:ring-rose-200 outline-none"
                />
                <button onClick={async () => { setIsGenerating(true); const img = await generateLogo(logoPrompt); setResult({image: img||undefined}); setIsGenerating(false); }} className="w-full rose-gold-gradient text-white font-bold py-3 rounded-2xl transition-transform hover:scale-[1.02]">Generate Identity</button>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-rose-100 shadow-xl">
                <h3 className="text-xl font-bold text-rose-900 mb-6">Market Trends Search</h3>
                <input
                  type="text"
                  placeholder="Ask about current luxury fashion trends..."
                  className="w-full bg-rose-50 border-none rounded-xl p-4 text-sm mb-4 text-black focus:ring-1 focus:ring-rose-200 outline-none"
                  onKeyDown={(e) => e.key === 'Enter' && handleGroundingSearch((e.target as HTMLInputElement).value)}
                />
                <p className="text-[10px] text-gray-400">Powered by Google Search Grounding</p>
              </div>
            </>
          )}

          {activeTab === 'lab' && (
            <div className="bg-white p-8 rounded-3xl border border-rose-100 shadow-xl">
              <h3 className="text-xl font-bold text-rose-900 mb-6">Pro Image Generation</h3>
              <p className="text-[10px] text-rose-400 mb-4 uppercase tracking-widest font-bold">Paid API Key Required for 1K-4K Output</p>
              <textarea
                value={proPrompt}
                onChange={(e) => setProPrompt(e.target.value)}
                placeholder="Describe a luxury product photoshoot..."
                className="w-full bg-rose-50 border-none rounded-2xl p-4 text-sm mb-4 h-32 text-black focus:ring-1 focus:ring-rose-200 outline-none"
              />
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-2">Resolution</label>
                  <select value={imgSize} onChange={(e:any) => setImgSize(e.target.value)} className="w-full bg-rose-50 rounded-xl p-2 text-sm border-none text-black outline-none">
                    <option>1K</option><option>2K</option><option>4K</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-2">Aspect Ratio</label>
                  <select value={imgAspect} onChange={(e) => setImgAspect(e.target.value)} className="w-full bg-rose-50 rounded-xl p-2 text-sm border-none text-black outline-none">
                    {['1:1', '3:4', '4:3', '9:16', '16:9'].map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
              </div>
              <button onClick={handleProGenerate} className="w-full rose-gold-gradient text-white font-bold py-3 rounded-2xl transition-transform hover:scale-[1.02]">Generate High-Res Shot</button>
            </div>
          )}

          {activeTab === 'analyze' && (
            <div className="bg-white p-8 rounded-3xl border border-rose-100 shadow-xl">
              <h3 className="text-xl font-bold text-rose-900 mb-6">Visual Intelligence</h3>
              <input type="file" accept="image/*,video/*" onChange={handleMediaUpload} className="hidden" id="analyze-media" />
              <label htmlFor="analyze-media" className="block w-full border-2 border-dashed border-rose-100 rounded-2xl p-8 text-center cursor-pointer mb-6 hover:bg-rose-50 transition-colors">
                {mediaFile ? (
                  mediaType.startsWith('image') ? <img src={mediaFile} className="h-40 mx-auto rounded-xl shadow-md" /> : <div className="p-4 text-rose-400 font-bold">Video Selected</div>
                ) : "Drop an Image or Video to Analyze"}
              </label>
              <textarea
                value={analyzePrompt}
                onChange={(e) => setAnalyzePrompt(e.target.value)}
                className="w-full bg-rose-50 border-none rounded-2xl p-4 text-sm mb-4 h-24 text-black focus:ring-1 focus:ring-rose-200 outline-none"
              />
              <button onClick={runAnalysis} className="w-full rose-gold-gradient text-white font-bold py-3 rounded-2xl transition-transform hover:scale-[1.02]">Run Pro Analysis</button>
            </div>
          )}
        </div>

        <div className="bg-white p-8 rounded-3xl border border-rose-100 shadow-xl min-h-[500px] flex flex-col">
          <h3 className="text-xl font-bold text-rose-900 mb-6">Insights Output</h3>
          {isGenerating ? (
            <div className="flex-grow flex flex-col items-center justify-center space-y-4">
              <div className="w-12 h-12 border-4 border-rose-100 border-t-rose-400 rounded-full animate-spin"></div>
              <p className="text-rose-400 font-serif italic animate-pulse">Consulting the oracle of elegance...</p>
            </div>
          ) : result ? (
            <div className="space-y-6 animate-fade-in overflow-y-auto max-h-[600px] pr-2">
              {result.image && <img src={result.image} className="w-full rounded-2xl border-4 border-rose-50 shadow-lg" />}
              {result.analysis && (
                <div className="bg-rose-50/50 p-6 rounded-2xl border border-rose-100">
                  <p className="text-gray-700 text-sm whitespace-pre-line leading-relaxed italic">{result.analysis}</p>
                </div>
              )}
              {result.links && result.links.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-rose-100">
                  <h4 className="text-xs font-bold text-rose-900 uppercase tracking-widest">Verified Sources:</h4>
                  {result.links.map((l: any, i: number) => (
                    <a key={i} href={l.uri} target="_blank" rel="noopener noreferrer" className="block text-xs text-rose-400 hover:text-rose-600 transition-colors">🔗 {l.title}</a>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="flex-grow flex flex-col items-center justify-center text-gray-300">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
               </svg>
               <p className="text-xs font-bold uppercase tracking-[0.2em]">Select a tool and start creating</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIStudio;
