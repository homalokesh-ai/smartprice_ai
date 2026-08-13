import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LoadingModal } from './components/LoadingModal';
import { ResultsDashboard } from './components/ResultsDashboard';
import { HistoryModal } from './components/HistoryModal';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FullComparisonResponse, HistoryRecord, SampleProduct } from './types';

export default function App() {
  const [urlInput, setUrlInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [comparisonResult, setComparisonResult] = useState<FullComparisonResponse | null>(null);
  
  const [samples, setSamples] = useState<SampleProduct[]>([]);
  const [historyRecords, setHistoryRecords] = useState<HistoryRecord[]>([]);

  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState<boolean>(false);

  // Fetch sample products & history on mount
  useEffect(() => {
    fetchSamples();
    fetchHistory();
  }, []);

  const fetchSamples = async () => {
    try {
      const res = await fetch('/api/demo-products');
      const data = await res.json();
      if (data.success && data.samples) {
        setSamples(data.samples);
      }
    } catch (e) {
      console.warn("Failed to fetch demo samples:", e);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await fetch('/api/history');
      const data = await res.json();
      if (data.success && data.records) {
        setHistoryRecords(data.records);
      }
    } catch (e) {
      console.warn("Failed to fetch history:", e);
    }
  };

  const handleCompare = async (overrideUrl?: string) => {
    const targetUrl = overrideUrl || urlInput;

    if (!targetUrl || targetUrl.trim() === '') {
      setErrorMessage('Please enter a valid product URL.');
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);

    try {
      const res = await fetch('/api/compare', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: targetUrl })
      });

      const data: FullComparisonResponse = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Please enter a valid Amazon or Flipkart product URL.');
        setIsLoading(false);
        return;
      }

      setComparisonResult(data);
      setIsLoading(false);

      // Refresh saved history records
      fetchHistory();

      // Smooth scroll to results
      setTimeout(() => {
        const resultsEl = document.getElementById('results-section');
        if (resultsEl) {
          resultsEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);

    } catch (err: any) {
      console.error("Comparison fetch error:", err);
      setErrorMessage("Network or server connection failed. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Navigation Header */}
      <Navbar
        onOpenHistory={() => {
          fetchHistory();
          setIsHistoryOpen(true);
        }}
        onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
      />

      {/* Hero Input Section */}
      <main className="flex-1">
        <HeroSection
          url={urlInput}
          setUrl={setUrlInput}
          onCompare={handleCompare}
          error={errorMessage}
          samples={samples}
          isLoading={isLoading}
        />

        {/* Results Dashboard */}
        {comparisonResult && (
          <div id="results-section">
            <ResultsDashboard data={comparisonResult} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 text-center text-xs text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-semibold text-slate-700">SmartPrice AI — Hackathon Edition MVP</p>
          <p className="text-slate-400">
            Powered by Gemini AI • Express • SQLite • Tailwind CSS
          </p>
        </div>
      </footer>

      {/* Modals */}
      <LoadingModal isOpen={isLoading} />
      
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        records={historyRecords}
        onSelectRecord={(url) => {
          setUrlInput(url);
          handleCompare(url);
        }}
      />

      <HowItWorksSection
        isOpen={isHowItWorksOpen}
        onClose={() => setIsHowItWorksOpen(false)}
      />

    </div>
  );
}
