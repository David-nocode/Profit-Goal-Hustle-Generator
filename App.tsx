
import React, { useState } from 'react';
import { AppView, UserInputs } from './types';
import InputForm from './components/InputForm';
import ResultsDisplay from './components/ResultsDisplay';
import SarcasticMode from './components/SarcasticMode';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('input');
  const [inputs, setInputs] = useState<UserInputs>({ goal: 0, days: 0 });

  const handleCalculate = (data: UserInputs) => {
    setInputs(data);
    if (data.goal > 10000 && data.days < 40) {
      setView('sarcastic');
    } else {
      setView('results');
    }
  };

  const handleReset = () => {
    setView('input');
  };

  if (view === 'sarcastic') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-white">
        <SarcasticMode goal={inputs.goal} days={inputs.days} onReset={handleReset} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-white overflow-x-hidden">
      <div className="main-container w-full">
        {view === 'input' ? (
          <div className="animate-in fade-in duration-700">
            <InputForm onCalculate={handleCalculate} />
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
             <ResultsDisplay goal={inputs.goal} days={inputs.days} onReset={handleReset} />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
