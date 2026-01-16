
import React, { useState } from 'react';
import { UserInputs } from '../types';
import { MIN_GOAL, MIN_DAYS } from '../constants';

interface InputFormProps {
  onCalculate: (data: UserInputs) => void;
}

const InputForm: React.FC<InputFormProps> = ({ onCalculate }) => {
  const [goal, setGoal] = useState<string>('');
  const [days, setDays] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const g = parseFloat(goal);
    const d = parseInt(days);

    if (isNaN(g) || g < MIN_GOAL) {
      setError(`min ${MIN_GOAL}`);
      return;
    }
    if (isNaN(d) || d < MIN_DAYS) {
      setError(`min ${MIN_DAYS} days`);
      return;
    }

    setError(null);
    onCalculate({ goal: g, days: d });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[600px] space-y-24">
      {/* Decorative Sentence */}
      <div className="text-center md:text-left">
        <h1 className="text-[36px] md:text-[44px] leading-tight font-medium text-gray-400">
          I want <br />
          to make{" "}
          <img 
            src="https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-IN2kL2g7P9fQEzxXoHR3UlFeAEcnAr.png&w=1000&q=75" 
            alt="Target" 
            className="inline-block w-[44px] h-[44px] mx-1 align-middle"
          />{" "}
          <span className="text-black font-semibold">
            {goal ? goal : "______"}
          </span>{" "}
          cedis <br />
          in{" "}
          <img 
            src="https://www.thiings.co/_next/image?url=https%3A%2F%2Flftz25oez4aqbxpq.public.blob.vercel-storage.com%2Fimage-ij7GEZhfmzLNlLgDJVhkST8FIm5rJV.png&w=1000&q=75" 
            alt="Calendar" 
            className="inline-block w-[44px] h-[44px] mx-1 align-middle"
          />{" "}
          <span className="text-black font-semibold">
            {days ? days : "______"}
          </span>{" "}
          days.
        </h1>
      </div>

      {/* Input Row - Aligned to the top of inputs */}
      <form 
        onSubmit={handleSubmit} 
        className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-4 w-full justify-center"
      >
        <div className="flex flex-col space-y-1 w-full md:w-[180px]">
          <input
            type="number"
            placeholder="GH amount"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="modern-input-box h-[56px]"
          />
          <p className="text-[12px] text-gray-400 ml-1">
            {error && error.includes('min 1000') ? <span className="text-red-500">{error}</span> : "*min 1000"}
          </p>
        </div>

        <div className="flex flex-col space-y-1 w-full md:w-[150px]">
          <input
            type="number"
            placeholder="number"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            className="modern-input-box h-[56px]"
          />
          <p className="text-[12px] text-gray-400 ml-1">
            {error && error.includes('days') ? <span className="text-red-500">{error}</span> : "*min 30 days"}
          </p>
        </div>

        <button
          type="submit"
          className="hustle-button w-full md:w-auto"
        >
          generate strategy
        </button>
      </form>
    </div>
  );
};

export default InputForm;
