
import React, { useState, useEffect, useMemo } from 'react';
import { ProductSuggestion } from '../types';
import { 
  DEFAULT_PPC, MIN_PPC, MAX_PPC,
  FALLBACK_PRODUCTS 
} from '../constants';
import { getProductSuggestions } from '../services/geminiService';

interface ResultsDisplayProps {
  goal: number;
  days: number;
  onReset: () => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ goal, days, onReset }) => {
  const maxPpcVal = useMemo(() => {
    return Math.min(MAX_PPC, Math.max(200, Math.ceil(goal / (1 * days))));
  }, [goal, days]);

  const minPpcVal = MIN_PPC;
  
  const [ppc, setPpc] = useState<number>(() => {
    if (DEFAULT_PPC >= minPpcVal && DEFAULT_PPC <= maxPpcVal) return DEFAULT_PPC;
    return Math.floor((minPpcVal + maxPpcVal) / 2);
  });
  
  const [suggestions, setSuggestions] = useState<ProductSuggestion[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [isAdjusting, setIsAdjusting] = useState<boolean>(false);

  const stats = useMemo(() => {
    const totalCustomers = Math.ceil(goal / ppc);
    const dailyCustomers = Math.ceil(totalCustomers / days);
    return { totalCustomers, dailyCustomers };
  }, [goal, days, ppc]);

  const fetchSuggestions = async (currentPpc: number) => {
    setLoading(true);
    try {
      const ideas = await getProductSuggestions(currentPpc);
      setSuggestions(ideas);
    } catch (err) {
      let range = 'low';
      if (currentPpc > 70) range = 'mid';
      if (currentPpc > 150) range = 'high';
      if (currentPpc > 280) range = 'premium';
      const pool = FALLBACK_PRODUCTS[range];
      setSuggestions(pool.sort(() => 0.5 - Math.random()).slice(0, 3));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestions(ppc);
  }, []);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPpc(parseInt(e.target.value));
  };

  const handleSliderRelease = () => {
    setIsAdjusting(false);
    fetchSuggestions(ppc);
  };

  const handleSliderStart = () => {
    setIsAdjusting(true);
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-12 max-w-[800px] mx-auto py-12 px-4">
      
      {/* Dynamic Results Sentence */}
      <div className="text-center w-full">
        <h1 className="text-[28px] md:text-[40px] leading-[1.4] font-medium text-gray-400">
          To make 
          <img src="https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-IN2kL2g7P9fQEzxXoHR3UlFeAEcnAr.png&w=1000&q=75" className="inline-block w-[36px] h-[36px] md:w-[44px] md:h-[44px] mx-2 align-middle" alt="Target" /> 
          <span className="text-black font-semibold whitespace-nowrap">{goal.toLocaleString()}</span> cedis <br />
          in 
          <img src="https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-ij7GEZhfmzLNlLgDJVhkST8FIm5rJV.png&w=1000&q=75" className="inline-block w-[36px] h-[36px] md:w-[44px] md:h-[44px] mx-2 align-middle" alt="Calendar" /> 
          <span className="text-black font-semibold">{days}</span> days. <br />
          You will need 
          <img src="https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-SSBtrTO0QRBRm4ldsdYVYECocsQVOk.png&w=1000&q=75" className="inline-block w-[36px] h-[36px] md:w-[44px] md:h-[44px] mx-2 align-middle" alt="Box" /> 
          <span className="text-black font-semibold underline underline-offset-4 decoration-black decoration-2">{stats.dailyCustomers}</span> {stats.dailyCustomers === 1 ? 'customer' : 'customers'} <br />
          a day, making you <br />
          <img src="https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-CsdmL6Mu7Mz9dPjZYw1Xq22mkGhekV.png&w=1000&q=75" className="inline-block w-[36px] h-[36px] md:w-[44px] md:h-[44px] mx-2 align-middle" alt="Profits" /> 
          <span className="text-black font-semibold underline underline-offset-4 decoration-black decoration-2">{ppc}</span> cedis profits each.
        </h1>
      </div>

      {/* Adjust Unit Profit Slider Section */}
      <div className="w-full space-y-6">
        <p className="text-[14px] font-bold text-black uppercase tracking-wide">Adjust unit profit</p>
        <div className="relative pt-6 pb-2">
          <input 
            type="range"
            className="thick-slider"
            min={minPpcVal}
            max={maxPpcVal}
            value={ppc}
            onChange={handleSliderChange}
            onMouseDown={handleSliderStart}
            onMouseUp={handleSliderRelease}
            onTouchStart={handleSliderStart}
            onTouchEnd={handleSliderRelease}
          />
        </div>
      </div>

      {/* Tactical Suggestions Header */}
      <div className="w-full flex justify-between items-end border-b border-gray-100 pb-2">
        <p className="text-[14px] font-bold text-black uppercase tracking-wide">Tactical suggestions</p>
        <p className="text-[14px] font-medium text-black">Total Reach: {stats.totalCustomers}</p>
      </div>

      {/* Suggestions List */}
      <div className="w-full min-h-[200px]">
        {(loading || isAdjusting) ? (
          <div className="flex flex-col items-center justify-center space-y-4 py-8">
            <span className="material-icons text-4xl text-black search-floating">search</span>
            <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">Recalculating...</p>
          </div>
        ) : (
          <div className="animate-in fade-in duration-500">
            {suggestions.map((item, idx) => (
              <div key={idx} className="suggestion-card">
                <div className="icon-box">
                  <span className="material-icons text-[24px] text-black">{item.icon}</span>
                </div>
                <div>
                  <h3 className="text-[14px] font-bold uppercase text-black leading-none mb-1">{item.name}</h3>
                  <p className="text-[13px] font-medium text-gray-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Branding & Reset Button */}
      <div className="w-full flex flex-col items-center pt-8 space-y-8">
        <button 
          onClick={onReset}
          className="hustle-button px-10"
        >
          new calculation
        </button>

        <div className="text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Hustle Calculator V2.0</p>
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-black-300 mt-1">Powered by Tendo</p>
        </div>
      </div>

    </div>
  );
};

export default ResultsDisplay;
