
import React, { useState } from 'react';
import { IFCElement, IFCProperty } from '../types';
import { chatAboutElement } from '../services/geminiService';

interface SidebarProps {
  element: IFCElement;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ element, onClose }) => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetInsight = async () => {
    setLoading(true);
    const propertiesStr = element.properties.map(p => `${p.name}: ${p.value}`).join(', ');
    const insight = await chatAboutElement(element.name || element.type, propertiesStr);
    setAiInsight(insight);
    setLoading(false);
  };

  // Explicitly type the accumulator to ensure TypeScript understands the resulting object structure
  const groupedProperties: Record<string, IFCProperty[]> = element.properties.reduce((acc, prop) => {
    const cat = prop.category || 'General';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(prop);
    return acc;
  }, {} as Record<string, IFCProperty[]>);

  return (
    <div className="w-80 md:w-96 bg-gray-900 border-l border-gray-800 flex flex-col h-full shadow-2xl z-40">
      <div className="p-6 border-b border-gray-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white truncate w-48">{element.name || 'Unnamed Element'}</h2>
          <p className="text-xs text-blue-500 font-mono mt-1 uppercase tracking-tight">{element.type}</p>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-lg text-gray-500 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Properties - Cast Object.entries to fix the 'unknown' type inference error */}
        {(Object.entries(groupedProperties) as [string, IFCProperty[]][]).map(([category, props]) => (
          <section key={category}>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">{category}</h3>
            <div className="space-y-2">
              {props.map((p, idx) => (
                <div key={idx} className="flex justify-between text-sm py-2 border-b border-gray-800/50 last:border-0">
                  <span className="text-gray-400">{p.name}</span>
                  <span className="text-gray-200 font-medium">{String(p.value)}</span>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* AI Action */}
        <div className="bg-gray-800/50 rounded-xl p-4 border border-blue-900/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-600 rounded-lg text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h4 className="font-semibold text-white">Expert Insight</h4>
          </div>
          
          {aiInsight ? (
            <div className="text-xs text-gray-300 leading-relaxed bg-black/30 p-3 rounded-lg border border-gray-700">
              {aiInsight}
            </div>
          ) : (
            <button 
              onClick={handleGetInsight}
              disabled={loading}
              className="w-full py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              {loading ? 'Consulting Gemini...' : 'Analyze with AI'}
            </button>
          )}
        </div>
      </div>

      <div className="p-4 bg-gray-950 border-t border-gray-800 text-[10px] text-gray-600 font-mono text-center">
        EXPRESS ID: {element.expressID}
      </div>
    </div>
  );
};

export default Sidebar;
