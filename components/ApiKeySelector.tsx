
import React from 'react';

interface ApiKeySelectorProps {
  onKeySelected: () => void;
}

const ApiKeySelector: React.FC<ApiKeySelectorProps> = ({ onKeySelected }) => {
  const handleOpenSelector = async () => {
    try {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      onKeySelected();
    } catch (err) {
      console.error("Error opening API key selector:", err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 px-6">
      <div className="glass max-w-md w-full p-8 rounded-3xl text-center space-y-6">
        <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/20">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold">API Key Required</h2>
        <p className="text-gray-400">
          To use Gemini 3 Pro Image generation, you must select a valid API key from a paid GCP project.
        </p>
        <div className="space-y-3">
          <button
            onClick={handleOpenSelector}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 transition-colors rounded-xl font-semibold shadow-lg shadow-indigo-500/20"
          >
            Select API Key
          </button>
          <a
            href="https://ai.google.dev/gemini-api/docs/billing"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Learn about API billing &rarr;
          </a>
        </div>
      </div>
    </div>
  );
};

export default ApiKeySelector;
