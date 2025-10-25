import React from 'react';
import type { HistoryItem } from '../types';
import { AI_MODELS } from '../constants';
import HistoryCard from './HistoryCard';
import ClockIcon from './icons/ClockIcon';
import TrashIcon from './icons/TrashIcon';

interface HistoryProps {
  history: HistoryItem[];
  onReuseItem: (item: HistoryItem) => void;
  onClearHistory: () => void;
}

const History: React.FC<HistoryProps> = ({ history, onReuseItem, onClearHistory }) => {
  if (history.length === 0) {
    return null;
  }

  const findModel = (modelId: string) => AI_MODELS.find(m => m.id === modelId);

  return (
    <div className="w-full max-w-2xl mx-auto z-10 mt-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-slate-300 flex items-center gap-2">
          <ClockIcon className="w-6 h-6" />
          History
        </h2>
        <button
          onClick={onClearHistory}
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-red-400 transition-colors"
        >
          <TrashIcon className="w-4 h-4" />
          Clear History
        </button>
      </div>
      <div className="space-y-4">
        {history.map(item => (
          <HistoryCard 
            key={item.id} 
            item={item} 
            model={findModel(item.modelId)} 
            onReuse={onReuseItem}
          />
        ))}
      </div>
    </div>
  );
};

export default History;
