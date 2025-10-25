
import React from 'react';
import type { ModelOption } from '../types';

interface ModelSelectorProps {
  models: ModelOption[];
  selectedModelId: string;
  onModelChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  disabled: boolean;
}

const ModelSelector: React.FC<ModelSelectorProps> = ({ models, selectedModelId, onModelChange, disabled }) => {
  const selectedModel = models.find(m => m.id === selectedModelId);

  return (
    <div className="w-full">
      <label htmlFor="model-select" className="block text-sm font-medium text-slate-300 mb-2">
        1. Select Target AI Model
      </label>
      <select
        id="model-select"
        value={selectedModelId}
        onChange={onModelChange}
        disabled={disabled}
        className="w-full bg-gray-900/50 border border-slate-600 text-white rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 block p-3 transition duration-200"
      >
        {models.map((model) => (
          <option key={model.id} value={model.id}>
            {model.name}
          </option>
        ))}
      </select>
      {selectedModel && (
        <p className="mt-2 text-sm text-slate-400">{selectedModel.description}</p>
      )}
    </div>
  );
};

export default ModelSelector;
