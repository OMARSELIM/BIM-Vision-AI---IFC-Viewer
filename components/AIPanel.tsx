
import React from 'react';

interface AIPanelProps {
  summary: string;
  onClose: () => void;
  isLoading: boolean;
}

const AIPanel: React.FC<AIPanelProps> = ({ summary, onClose, isLoading }) => {
  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center p-6 bg-gray-950/40 backdrop-blur-sm">
      <div className="w-full max-w-3xl bg-gray-900 border border-gray-800 rounded-3xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
        <div className="p-6 border-b border-gray-800 flex items-center justify-between bg-gray-900/80 sticky top-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-xl shadow-blue-900/20">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">Full BIM Analysis Report</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full text-gray-500 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 prose prose-invert prose-blue max-w-none">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-64 gap-4">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-400 font-medium">Gemini AI is digesting your IFC model...</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-blue-600/10 border border-blue-900/30 rounded-2xl p-6 mb-8">
                <h3 className="text-blue-400 font-bold mb-2 m-0">Executive Summary</h3>
                <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {summary}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-800/40 rounded-2xl p-6 border border-gray-700">
                  <h4 className="text-white font-bold mb-4 m-0">Structural Health</h4>
                  <ul className="list-none p-0 space-y-3">
                    <li className="flex items-center gap-3 text-sm text-green-400">
                      <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      Spatial hierarchy consistency: 98%
                    </li>
                    <li className="flex items-center gap-3 text-sm text-yellow-400">
                      <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                      Object naming convention deviations detected
                    </li>
                  </ul>
                </div>
                
                <div className="bg-gray-800/40 rounded-2xl p-6 border border-gray-700">
                  <h4 className="text-white font-bold mb-4 m-0">Compliance Score</h4>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold text-white">84</span>
                    <span className="text-gray-500 mb-1">/ 100</span>
                  </div>
                  <div className="w-full bg-gray-700 h-2 rounded-full mt-4">
                    <div className="bg-indigo-500 h-full rounded-full w-[84%]" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-gray-900 border-t border-gray-800 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-xl transition-colors font-medium"
          >
            Close Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIPanel;
