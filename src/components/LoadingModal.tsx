import React, { useEffect, useState } from 'react';
import { Sparkles, CheckCircle2, Loader2, Search, Cpu, BarChart3, Bot } from 'lucide-react';

interface LoadingModalProps {
  isOpen: boolean;
}

const STEPS = [
  { id: 1, label: 'Analyzing product URL & extracting metadata...', icon: Search },
  { id: 2, label: 'Identifying product specs, brand & variant...', icon: Cpu },
  { id: 3, label: 'Finding equivalent products across stores...', icon: Search },
  { id: 4, label: 'Performing AI spec matching...', icon: Bot },
  { id: 5, label: 'Comparing prices & calculating best value score...', icon: BarChart3 },
  { id: 6, label: 'Generating AI recommendation report...', icon: Sparkles }
];

export const LoadingModal: React.FC<LoadingModalProps> = ({ isOpen }) => {
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(1);
      return;
    }

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < STEPS.length) return prev + 1;
        return prev;
      });
    }, 600);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 text-center relative overflow-hidden">
        
        {/* Glow backdrop */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-200 rounded-full blur-2xl opacity-50"></div>
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-blue-200 rounded-full blur-2xl opacity-50"></div>

        {/* Header Icon */}
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 mx-auto flex items-center justify-center mb-4 shadow-xs">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>

        <h3 className="text-xl font-bold text-slate-900">SmartPrice AI Engine</h3>
        <p className="text-xs text-slate-500 mt-1 mb-6">Analyzing multi-store catalog listings in real-time</p>

        {/* Step-by-Step Progress List */}
        <div className="space-y-3 text-left">
          {STEPS.map((step) => {
            const isDone = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            const IconComponent = step.icon;

            return (
              <div
                key={step.id}
                className={`flex items-center gap-3 p-2.5 rounded-xl transition-all ${
                  isCurrent
                    ? 'bg-indigo-50/80 border border-indigo-200 text-indigo-900 font-semibold'
                    : isDone
                    ? 'text-slate-600 bg-slate-50/50'
                    : 'text-slate-400 opacity-60'
                }`}
              >
                <div className="shrink-0">
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : isCurrent ? (
                    <Loader2 className="w-5 h-5 text-indigo-600 animate-spin" />
                  ) : (
                    <IconComponent className="w-5 h-5 text-slate-300" />
                  )}
                </div>
                <span className="text-xs sm:text-sm">{step.label}</span>
              </div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="mt-6 w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-indigo-600 to-blue-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
          ></div>
        </div>

      </div>
    </div>
  );
};
