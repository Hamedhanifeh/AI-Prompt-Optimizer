
import React from 'react';

interface PromptInputProps {
  prompt: string;
  onPromptChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
  disabled: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ prompt, onPromptChange, placeholder, disabled }) => {
  return (
    <div className="w-full">
      <label htmlFor="prompt-input" className="block text-sm font-medium text-slate-300 mb-2">
        2. Enter Your Prompt
      </label>
      <textarea
        id="prompt-input"
        rows={6}
        value={prompt}
        onChange={onPromptChange}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full bg-gray-900/50 border border-slate-600 text-white rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 block p-3 transition duration-200 placeholder-slate-500"
      />
    </div>
  );
};

export default PromptInput;
