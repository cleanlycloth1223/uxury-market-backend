
import React, { useState } from 'react';
import { generateVeoVideo } from '../services/geminiService';

const VeoStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [image, setImage] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');

  const messages = [
    "Sourcing finest silk pixels...",
    "Stitching together your luxury vision...",
    "Applying high-end rose gold filters...",
    "Perfecting the feminine grace of your video...",
    "Almost ready for the runway..."
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const generate = async () => {
    if (!prompt && !image) return;
    
    try {
      // Mandatory API key selection check for Veo models
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio.openSelectKey();
      }

      setIsGenerating(true);
      let msgIdx = 0;
      const interval = setInterval(() => {
        setLoadingMsg(messages[msgIdx % messages.length]);
        msgIdx++;
      }, 4000);

      const result = await generateVeoVideo(prompt, aspectRatio, image || undefined);
      setVideoUrl(result);
      clearInterval(interval);
    } catch (error: any) {
      console.error("Veo Generation failed:", error);
      if (error.message?.includes("PERMISSION_DENIED") || error.message?.includes("Requested entity was not found")) {
        alert("Veo video generation requires a paid API key from a project with billing enabled. Please select a valid project.");
        await (window as any).aistudio.openSelectKey();
      } else {
        alert("Video synthesis failed. Please check your prompt and try again.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 animate-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif text-rose-900 font-bold mb-4 italic">Seham Motion</h2>
        <p className="text-gray-500">Transform your static luxury products into cinematic experiences.</p>
        <p className="text-xs text-rose-300 mt-4 bg-rose-50 inline-block px-4 py-2 rounded-full border border-rose-100">
          Note: This requires a paid API key from <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline font-bold">Google Cloud Billing</a>.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 bg-white p-10 rounded-[3rem] shadow-2xl border border-rose-50">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-rose-900 mb-2">Video Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A silk gown flowing in the desert wind at sunset..."
              className="w-full bg-rose-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-rose-200 h-32 text-black outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-rose-900 mb-2">Starting Image (Optional)</label>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="veo-img" />
            <label htmlFor="veo-img" className="block w-full border-2 border-dashed border-rose-100 rounded-2xl p-6 text-center cursor-pointer hover:bg-rose-50 transition-colors">
              {image ? <img src={image} className="h-32 mx-auto rounded-lg object-cover shadow-sm" /> : "Upload Image to Animate"}
            </label>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-bold text-rose-900 mb-2">Aspect Ratio</label>
              <div className="flex gap-2">
                {['16:9', '9:16'].map(r => (
                  <button
                    key={r}
                    onClick={() => setAspectRatio(r as any)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${aspectRatio === r ? 'bg-rose-400 border-rose-400 text-white shadow-md' : 'bg-white border-rose-100 text-rose-900 hover:bg-rose-50'}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={generate}
            disabled={isGenerating}
            className="w-full rose-gold-gradient text-white font-bold py-4 rounded-2xl shadow-lg hover:scale-[1.02] transition-transform disabled:opacity-50 uppercase tracking-widest text-xs"
          >
            {isGenerating ? "Cinematography in Progress..." : "Generate Luxury Video"}
          </button>
        </div>

        <div className="flex flex-col items-center justify-center bg-rose-50 rounded-[2rem] overflow-hidden min-h-[400px] relative border border-rose-100 shadow-inner">
          {isGenerating ? (
            <div className="text-center space-y-4 p-8">
              <div className="w-16 h-16 border-4 border-rose-200 border-t-rose-500 rounded-full animate-spin mx-auto"></div>
              <p className="text-rose-600 font-serif italic animate-pulse">{loadingMsg}</p>
            </div>
          ) : videoUrl ? (
            <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover" />
          ) : (
            <div className="text-rose-200 text-center space-y-4 p-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mx-auto opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <p className="text-sm font-bold uppercase tracking-widest">Your cinematic vision will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VeoStudio;
