
import React from 'react';
import SparklesIcon from './icons/SparklesIcon';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-8">
      <div className="inline-flex items-center justify-center gap-3">
        <SparklesIcon className="w-10 h-10 text-cyan-300" />
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-cyan-300">
          AI Prompt Optimizer
        </h1>
      </div>
      <p className="mt-4 text-lg text-slate-400">
        Refine your prompts for superior AI results. (پرامپت های خود را برای نتایج بهتر اصلاح کنید)
      </p>
    </header>
  );
};

export default Header;
