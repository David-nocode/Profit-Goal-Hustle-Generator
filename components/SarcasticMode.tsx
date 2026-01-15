
import React, { useMemo } from 'react';
import { SARCASTIC_MESSAGES } from '../constants';

interface SarcasticModeProps {
  goal: number;
  days: number;
  onReset: () => void;
}

const SarcasticMode: React.FC<SarcasticModeProps> = ({ goal, days, onReset }) => {
  const message = useMemo(() => {
    const randomMsg = SARCASTIC_MESSAGES[Math.floor(Math.random() * SARCASTIC_MESSAGES.length)];
    return randomMsg
      .replace('{goal}', goal.toLocaleString())
      .replace('{days}', days.toString());
  }, [goal, days]);

  return (
    <div className="w-full max-w-[600px] bg-black text-white rounded-[40px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] flex flex-col items-center p-12 md:p-16 relative animate-in zoom-in-95 duration-500">
      {/* Texture overlay for depth */}
      <div className="texture-overlay opacity-5" />
      
      {/* Top Header Section */}
      <div className="flex flex-col items-center space-y-6 mb-12 relative z-10">
        <div className="w-20 h-20 bg-white text-black rounded-3xl flex items-center justify-center rotate-3 shadow-xl">
          <span className="material-icons text-4xl">priority_high</span>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="border border-white/20 px-3 py-1 rounded-md mb-3">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50">Module: Reality_Check.v2</span>
          </div>
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-red-500">System Logic Exception</h2>
        </div>
      </div>

      {/* Message Section */}
      <div className="text-center mb-16 relative z-10">
        <h1 className="text-3xl md:text-4xl font-black leading-[1.2] italic tracking-tight text-white px-4">
          "{message}"
        </h1>
      </div>

      {/* Footer Info & Action */}
      <div className="w-full space-y-8 relative z-10">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col items-center">
            <span className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-1">Target</span>
            <span className="text-lg font-bold">GH{goal.toLocaleString()}</span>
          </div>
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col items-center">
            <span className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-1">Window</span>
            <span className="text-lg font-bold">{days} Days</span>
          </div>
        </div>

        <button
          onClick={onReset}
          className="w-full h-[72px] bg-white text-black rounded-2xl font-black text-[15px] uppercase tracking-[0.2em] transition-all hover:bg-gray-200 active:scale-[0.98] flex items-center justify-center space-x-3 shadow-2xl"
        >
          <span>Recalibrate Expectations</span>
          <span className="material-icons">settings_backup_restore</span>
        </button>
        
        <p className="text-center text-[10px] font-medium text-white/20 uppercase tracking-widest">
          Error code: AMBITION_OVERLOAD_001
        </p>
      </div>
    </div>
  );
};

export default SarcasticMode;
