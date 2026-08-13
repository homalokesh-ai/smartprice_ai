import React, { useState } from 'react';
import { 
  Sparkles, ExternalLink, Award, TrendingDown, Star, CheckCircle2, 
  ChevronDown, ChevronUp, Bot, ArrowUpRight, DollarSign, Tag, ShieldCheck,
  TrendingUp, Calendar, Info
} from 'lucide-react';
import { FullComparisonResponse } from '../types';

interface ResultsDashboardProps {
  data: FullComparisonResponse;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ data }) => {
  const [showAiMatching, setShowAiMatching] = useState(false);
  const { product, comparison, recommendation, price_history, is_demo } = data;
  const bestListing = comparison.best_deal_listing;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
      
      {/* 1. Product Found Top Header Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 flex-1">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-slate-50 border border-slate-200 shrink-0 overflow-hidden flex items-center justify-center p-2">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-contain"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                {product.brand}
              </span>
              {product.variant && (
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                  {product.variant}
                </span>
              )}
              {product.color && (
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-slate-50 text-slate-600 border border-slate-200">
                  {product.color}
                </span>
              )}
              {is_demo && (
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200/80 flex items-center gap-1">
                  <Info className="w-3 h-3 text-amber-600" /> Demo Data
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              {product.name}
            </h2>

            <div className="flex items-center space-x-3 text-xs text-slate-500 pt-1">
              <span className="flex items-center gap-1 font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                {product.rating}
              </span>
              <span>•</span>
              <span>{product.reviews.toLocaleString()} ratings</span>
              <span>•</span>
              <span>Extracted from {product.platform}</span>
            </div>
          </div>
        </div>

        {/* Total Savings Callout */}
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-5 rounded-2xl shadow-lg shadow-emerald-500/15 text-center min-w-[220px] w-full md:w-auto">
          <p className="text-xs font-medium uppercase tracking-wider text-emerald-100">Maximum Potential Savings</p>
          <div className="text-3xl font-extrabold mt-1">
            ₹{comparison.max_savings.toLocaleString('en-IN')}
          </div>
          <p className="text-xs text-emerald-100/90 mt-1">
            Save up to {comparison.savings_percentage}% across stores
          </p>
        </div>

      </div>

      {/* 2. AI Recommendation Highlight Card */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-indigo-800/50 relative overflow-hidden">
        
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center gap-2 text-indigo-300 font-semibold text-xs tracking-wider uppercase mb-3">
          <Bot className="w-4 h-4 text-indigo-400" />
          <span>🤖 AI Recommendation Report</span>
          <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 text-[10px]">
            Powered by Gemini
          </span>
        </div>

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 flex-1">
            <h3 className="text-2xl font-bold flex items-center gap-2">
              Best Overall Value: <span className="text-emerald-400">{recommendation.recommended_platform}</span>
            </h3>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-3xl">
              "{recommendation.recommendation}"
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              {recommendation.key_highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-indigo-200 bg-indigo-950/60 border border-indigo-800/40 rounded-lg px-3 py-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          <a
            href={bestListing.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm sm:text-base rounded-xl shadow-lg shadow-emerald-500/25 transition-all shrink-0 w-full lg:w-auto text-center cursor-pointer"
          >
            <span>View Deal on {bestListing.platform}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* 3. Multi-Store Price Comparison Table & Cards */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-6">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <span>Price Comparison Across Stores</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Ranked by transparent Best Value Scoring (60% Price + 25% Rating + 15% Review Count)
            </p>
          </div>

          <button
            onClick={() => setShowAiMatching(!showAiMatching)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg border border-indigo-200 transition-colors cursor-pointer"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>{showAiMatching ? 'Hide AI Matching Details' : 'View AI Spec Matching Rationale'}</span>
            {showAiMatching ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* AI Spec Match Transparency Box */}
        {showAiMatching && (
          <div className="p-4 bg-indigo-50/70 border border-indigo-200/80 rounded-xl space-y-2 animate-fade-in">
            <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              AI Product Variant Matcher Validation
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {comparison.all_listings.map((l, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg border border-indigo-100 text-xs space-y-1">
                  <div className="flex justify-between items-center font-bold text-slate-800">
                    <span>{l.platform} Listing</span>
                    <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {(l.ai_match_confidence * 100).toFixed(0)}% AI Match Confidence
                    </span>
                  </div>
                  <p className="text-slate-600 italic">"{l.ai_match_reason}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Comparison List Cards */}
        <div className="space-y-3">
          {comparison.all_listings.map((item, index) => {
            return (
              <div
                key={index}
                className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                  item.is_best_deal
                    ? 'bg-gradient-to-r from-indigo-50/90 via-emerald-50/40 to-white border-emerald-500/80 shadow-sm ring-1 ring-emerald-500/30'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Platform & Title */}
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 font-bold text-slate-800 flex items-center justify-center text-xs shrink-0 border border-slate-200">
                    {item.platform}
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-900 text-base">{item.platform}</span>
                      
                      {item.is_best_deal && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-600 text-white text-xs font-bold rounded-md shadow-2xs">
                          <Award className="w-3 h-3" /> 🏆 BEST DEAL
                        </span>
                      )}

                      {item.is_lowest_price && !item.is_best_deal && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-blue-100 text-blue-800 text-xs font-semibold rounded-md border border-blue-200">
                          Lowest Price
                        </span>
                      )}

                      <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded font-mono">
                        Score: {item.value_score}/100
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-1">{item.name}</p>

                    <div className="flex items-center gap-3 text-xs text-slate-500 pt-0.5">
                      <span className="flex items-center gap-1 text-amber-600 font-medium">
                        <Star className="w-3 h-3 fill-amber-500" />
                        {item.rating} ({item.reviews.toLocaleString()} reviews)
                      </span>
                      <span>•</span>
                      <span className="text-emerald-700 font-medium">{item.delivery || 'In Stock'}</span>
                    </div>
                  </div>
                </div>

                {/* Price & Buy Button */}
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <div className="text-left md:text-right">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl sm:text-2xl font-extrabold text-slate-900">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                      {item.original_price > item.price && (
                        <span className="text-xs text-slate-400 line-through">
                          ₹{item.original_price.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    {item.discount > 0 && (
                      <span className="text-xs font-semibold text-emerald-600">
                        {item.discount}% Off
                      </span>
                    )}
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer shrink-0 ${
                      item.is_best_deal
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <span>Buy Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* 4. Price History Section (Section 20 Bonus Feature) */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-indigo-600" />
              <span>30-Day Price History Trend</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Historical price recordings from database records
            </p>
          </div>

          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-lg border border-emerald-200 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Price Trend Advice: Good Time to Buy!</span>
          </div>
        </div>

        {/* Visual Bar Chart */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {price_history.map((pt, idx) => (
            <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-center space-y-1">
              <p className="text-xs font-medium text-slate-500 flex items-center justify-center gap-1">
                <Calendar className="w-3 h-3 text-slate-400" /> {pt.date_recorded}
              </p>
              <p className="text-lg font-bold text-slate-900">₹{pt.price.toLocaleString('en-IN')}</p>
              <p className="text-[11px] text-slate-500">{pt.platform}</p>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};
