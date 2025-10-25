
import React, { useState, useEffect } from 'react';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';

interface OptimizedPromptDisplayProps {
  prompt: string;
  isLoading: boolean;
  error: string | null;
}

const OptimizedPromptDisplay: React.FC<OptimizedPromptDisplayProps> = ({ prompt, isLoading, error }) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!prompt) {
      setIsCopied(false);
    }
  }, [prompt]);

  const handleCopy = () => {
    if (prompt) {
      navigator.clipboard.writeText(prompt);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-300"></div>
          <p className="ml-3 text-slate-400">Optimizing...</p>
        </div>
      );
    }
    if (error) {
      return <p className="text-red-400">{error}</p>;
    }
    if (prompt) {
      return <p className="whitespace-pre-wrap">{prompt}</p>;
    }
    return <p className="text-slate-500">Your optimized prompt will appear here.</p>;
  };

  return (
    <div className="w-full mt-6">
      <label className="block text-sm font-medium text-slate-300 mb-2">3. Optimized Prompt</label>
      <div className="relative w-full min-h-[160px] bg-gray-900/50 border border-slate-600 text-slate-200 rounded-lg p-4 transition duration-200">
        {renderContent()}
        {prompt && !isLoading && !error && (
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 p-2 rounded-md bg-slate-700/50 hover:bg-slate-600/70 transition-colors duration-200 text-slate-300 hover:text-white"
            aria-label="Copy prompt"
          >
            {isCopied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5" />}
          </button>
        )}
      </div>
    </div>
  );
};

export default OptimizedPromptDisplay;
