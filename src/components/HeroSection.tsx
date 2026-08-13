import React, { useState } from 'react';
import { Search, Sparkles, ExternalLink, AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SampleProduct } from '../types';

interface HeroSectionProps {
  url: string;
  setUrl: (url: string) => void;
  onCompare: (urlToCompare?: string) => void;
  error: string | null;
  samples: SampleProduct[];
  isLoading: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  url,
  setUrl,
  onCompare,
  error,
  samples,
  isLoading
}) => {
  const [detectedPlatform, setDetectedPlatform] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setUrl(val);

    const lower = val.toLowerCase();
    if (lower.includes('amazon.')) setDetectedPlatform('Amazon');
    else if (lower.includes('flipkart.')) setDetectedPlatform('Flipkart');
    else if (lower.includes('croma.')) setDetectedPlatform('Croma');
    else if (lower.includes('reliancedigital.')) setDetectedPlatform('Reliance Digital');
    else if (lower.includes('tatacliq.')) setDetectedPlatform('Tata CLiQ');
    else setDetectedPlatform(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCompare();
  };

  const handleSampleClick = (sampleUrl: string) => {
    setUrl(sampleUrl);
    onCompare(sampleUrl);
  };

  return (
    <section className="relative pt-10 pb-12 overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/20 to-white">
      
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none opacity-40 blur-3xl overflow-hidden -z-10">
        <div className="absolute -top-10 left-1/4 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-2xl animate-pulse"></div>
        <div className="absolute top-10 right-1/4 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-2xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        
        {/* Hackathon AI Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100/80 border border-indigo-200/80 text-indigo-800 text-xs font-semibold mb-6 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-spin" style={{ animationDuration: '4s' }} />
          <span>Smart Price Comparison Engine</span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
          <span className="text-indigo-600 font-normal">Hackathon MVP</span>
        </div>

        {/* Title & Subtitle */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
          SmartPrice <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800">AI</span>
        </h1>
        <p className="mt-4 text-lg sm:text-xl font-medium text-slate-600 max-w-2xl mx-auto">
          Paste a product URL. Let AI find the best deal.
        </p>

        {/* Search URL Form */}
        <form onSubmit={handleSubmit} className="mt-8 max-w-3xl mx-auto">
          <div className="relative flex flex-col sm:flex-row items-stretch gap-2 p-2 bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200/90 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all">
            
            <div className="relative flex-1 flex items-center pl-3">
              <Search className="w-5 h-5 text-slate-400 shrink-0 mr-2" />
              <input
                type="url"
                value={url}
                onChange={handleInputChange}
                placeholder="Paste your Amazon or Flipkart product URL..."
                required
                className="w-full text-slate-900 placeholder-slate-400 text-sm sm:text-base bg-transparent border-0 focus:outline-none focus:ring-0 py-2.5 pr-10"
              />

              {/* Detected Platform Badge */}
              {detectedPlatform && (
                <span className="absolute right-3 inline-flex items-center gap-1 px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-md border border-indigo-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                  {detectedPlatform}
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold text-sm sm:text-base rounded-xl shadow-md shadow-indigo-600/25 hover:shadow-indigo-600/35 active:scale-[0.99] transition-all disabled:opacity-70 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <span>Compare Prices</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Error Alert Box */}
        {error && (
          <div className="mt-4 max-w-2xl mx-auto p-3.5 bg-rose-50 border border-rose-200/90 rounded-xl flex items-center gap-2.5 text-rose-700 text-sm text-left shadow-xs animate-shake">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <div className="flex-1 font-medium">{error}</div>
          </div>
        )}

        {/* Sample Quick-Click Chips */}
        <div className="mt-6 pt-2">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
            Or try a sample URL with 1-click:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {samples.map((sample) => (
              <button
                key={sample.id}
                onClick={() => handleSampleClick(sample.url)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 text-slate-700 text-xs font-medium transition-all shadow-2xs hover:shadow-xs cursor-pointer"
              >
                <img src={sample.image} alt={sample.name} className="w-4 h-4 rounded object-cover" />
                <span>{sample.name.split('(')[0].trim()}</span>
                <span className="text-indigo-600 font-semibold">₹{sample.sample_price?.toLocaleString('en-IN')}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Supported Platforms Strip */}
        <div className="mt-10 pt-6 border-t border-slate-200/60 max-w-3xl mx-auto">
          <p className="text-xs font-medium text-slate-500 mb-3">Supported Platforms & Comparison Partners</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 opacity-80">
            <span className="text-sm font-bold text-slate-700 px-3 py-1 bg-amber-50 text-amber-800 rounded-md border border-amber-200/60">Amazon India</span>
            <span className="text-sm font-bold text-slate-700 px-3 py-1 bg-blue-50 text-blue-800 rounded-md border border-blue-200/60">Flipkart</span>
            <span className="text-sm font-bold text-slate-700 px-3 py-1 bg-teal-50 text-teal-800 rounded-md border border-teal-200/60">Croma</span>
            <span className="text-sm font-bold text-slate-700 px-3 py-1 bg-red-50 text-red-800 rounded-md border border-red-200/60">Reliance Digital</span>
            <span className="text-sm font-bold text-slate-700 px-3 py-1 bg-purple-50 text-purple-800 rounded-md border border-purple-200/60">Tata CLiQ</span>
          </div>
        </div>

      </div>
    </section>
  );
};
