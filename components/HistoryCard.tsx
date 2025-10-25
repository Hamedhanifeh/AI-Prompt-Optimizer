import React from 'react';
import type { HistoryItem, ModelOption } from '../types';
import ReuseIcon from './icons/ReuseIcon';
import SparklesIcon from './icons/SparklesIcon';

interface HistoryCardProps {
  item: HistoryItem;
  model: ModelOption | undefined;
  onReuse: (item: HistoryItem) => void;
}

const HistoryCard: React.FC<HistoryCardProps> = ({ item, model, onReuse }) => {
  return (
    <div className="bg-gray-800/60 border border-slate-700 rounded-lg p-4 relative group transition-all hover:border-cyan-500/50">
      <div className="flex justify-between items-start">
        <div>
          <span className="text-xs font-semibold px-2 py-1 bg-cyan-800/50 text-cyan-200 rounded-full">
            {model?.name || 'Unknown Model'}
          </span>
          <p className="text-xs text-slate-500 mt-2">
            {new Date(item.timestamp).toLocaleString()}
          </p>
        </div>
        <button
          onClick={() => onReuse(item)}
          className="p-2 rounded-md bg-slate-700/50 hover:bg-cyan-600/70 transition-colors duration-200 text-slate-300 hover:text-white opacity-0 group-hover:opacity-100 focus:opacity-100"
          aria-label="Reuse this entry"
          title="Reuse this entry"
        >
          <ReuseIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-4 space-y-3">
        <div>
          <p className="text-sm font-medium text-slate-400 mb-1">Original:</p>
          <p className="text-slate-300 text-sm font-mono bg-gray-900/50 p-2 rounded-md truncate">
            {item.originalPrompt}
          </p>
        </div>
        <div>
           <p className="text-sm font-medium text-cyan-300 mb-1 flex items-center gap-1.5">
             <SparklesIcon className="w-4 h-4" />
             Optimized:
           </p>
          <p className="text-slate-200 text-sm whitespace-pre-wrap bg-gray-900/50 p-2 rounded-md">
            {item.optimizedPrompt}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HistoryCard;
