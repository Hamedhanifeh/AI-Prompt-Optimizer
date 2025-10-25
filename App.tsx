import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { AI_MODELS } from './constants';
import { optimizePrompt } from './services/geminiService';
import * as storageService from './services/storageService';
import type { HistoryItem } from './types';
import Header from './components/Header';
import ModelSelector from './components/ModelSelector';
import PromptInput from './components/PromptInput';
import OptimizedPromptDisplay from './components/OptimizedPromptDisplay';
import History from './components/History';
import SparklesIcon from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [selectedModelId, setSelectedModelId] = useState<string>(AI_MODELS[0].id);
  const [userPrompt, setUserPrompt] = useState<string>('');
  const [optimizedPrompt, setOptimizedPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const lastSession = storageService.getLastSession();
    if (lastSession) {
      setSelectedModelId(lastSession.lastModelId);
      setUserPrompt(lastSession.lastUserPrompt);
    }
    setHistory(storageService.getHistory());
  }, []);

  const selectedModel = useMemo(() => AI_MODELS.find(m => m.id === selectedModelId)!, [selectedModelId]);

  const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newModelId = e.target.value;
    setSelectedModelId(newModelId);
    storageService.saveLastSession({ lastModelId: newModelId, lastUserPrompt: userPrompt });
  };
  
  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newPrompt = e.target.value;
    setUserPrompt(newPrompt);
    storageService.saveLastSession({ lastModelId: selectedModelId, lastUserPrompt: newPrompt });
  };

  const handleOptimize = useCallback(async () => {
    if (!userPrompt.trim()) {
      setError("Please enter a prompt before optimizing.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setOptimizedPrompt('');

    try {
      const result = await optimizePrompt(selectedModel.id, userPrompt);
      setOptimizedPrompt(result);
      const newHistory = storageService.addToHistory({
        originalPrompt: userPrompt,
        optimizedPrompt: result,
        modelId: selectedModel.id,
      });
      setHistory(newHistory);
      setUserPrompt(''); // Clear prompt on success
      storageService.saveLastSession({ lastModelId: selectedModel.id, lastUserPrompt: '' });

    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [userPrompt, selectedModel]);

  const handleReuseHistoryItem = (item: HistoryItem) => {
    setSelectedModelId(item.modelId);
    setUserPrompt(item.originalPrompt);
    setOptimizedPrompt(item.optimizedPrompt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    const updatedHistory = storageService.clearHistory();
    setHistory(updatedHistory);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center justify-start py-10 px-4 selection:bg-cyan-500/30">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-x-1/2 translate-y-1/4 w-[800px] h-[800px] bg-cyan-900/40 rounded-full blur-[200px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 left-0 translate-x-1/2 -translate-y-1/4 w-[600px] h-[600px] bg-indigo-900/40 rounded-full blur-[200px] animate-[pulse_10s_ease-in-out_infinite_2s]"></div>
      </div>

      <main className="w-full z-10">
        <div className="w-full max-w-2xl mx-auto bg-gray-800/50 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl shadow-black/20 p-6 md:p-8">
          <Header />
          
          <div className="space-y-6">
            <ModelSelector 
              models={AI_MODELS} 
              selectedModelId={selectedModelId}
              onModelChange={handleModelChange}
              disabled={isLoading}
            />

            <PromptInput 
              prompt={userPrompt}
              onPromptChange={handlePromptChange}
              placeholder={selectedModel.placeholder}
              disabled={isLoading}
            />

            <div className="pt-2">
              <button
                onClick={handleOptimize}
                disabled={isLoading || !userPrompt}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-lg font-semibold text-white bg-cyan-600 rounded-lg shadow-lg hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:shadow-none transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-cyan-500/50"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Optimizing...
                  </>
                ) : (
                  <>
                    <SparklesIcon className="w-6 h-6"/>
                    Optimize Prompt
                  </>
                )}
              </button>
            </div>
            
            <OptimizedPromptDisplay 
              prompt={optimizedPrompt}
              isLoading={isLoading && !optimizedPrompt}
              error={error}
            />
          </div>
        </div>
        
        <History 
          history={history}
          onReuseItem={handleReuseHistoryItem}
          onClearHistory={handleClearHistory}
        />
      </main>

      <footer className="text-center mt-8 text-slate-500 z-10">
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
