
import React, { useState, useCallback, useRef, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Viewer3D from './components/Viewer3D';
import AIPanel from './components/AIPanel';
import { IFCElement } from './types';
import { analyzeIFCModel } from './services/geminiService';

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedElement, setSelectedElement] = useState<IFCElement | null>(null);
  const [modelSummary, setModelSummary] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showAI, setShowAI] = useState<boolean>(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.name.toLowerCase().endsWith('.ifc')) {
      setSelectedFile(file);
      setSelectedElement(null);
      setModelSummary('');
      // In a real app, we'd trigger an analysis after loading
    } else {
      alert("Please upload a valid .ifc file");
    }
  };

  const onElementSelected = (element: IFCElement) => {
    setSelectedElement(element);
  };

  const handleRunAIAnalysis = async () => {
    if (!selectedFile) return;
    setIsLoading(true);
    // Simulate metadata extraction for the prompt
    const fakeMetadata = `Model Name: ${selectedFile.name}, Type: Architectural, Elements: 145, Levels: 4`;
    const analysis = await analyzeIFCModel(fakeMetadata);
    setModelSummary(analysis);
    setShowAI(true);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-950 font-sans">
      <Header onUpload={handleFileUpload} onAnalyze={handleRunAIAnalysis} isFileLoaded={!!selectedFile} />
      
      <main className="flex-1 flex overflow-hidden relative">
        {/* 3D Viewer Area */}
        <div className="flex-1 bg-black relative">
          {selectedFile ? (
            <Viewer3D file={selectedFile} onSelect={onElementSelected} />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 p-8 text-center">
              <div className="w-24 h-24 mb-6 border-2 border-dashed border-gray-700 rounded-2xl flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-gray-300">Open an IFC File</h2>
              <p className="mt-2 max-w-sm">
                Upload your Building Information Model (BIM) to visualize, inspect properties, and get AI insights.
              </p>
              <label className="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg cursor-pointer transition-colors font-medium">
                Browse Files
                <input type="file" className="hidden" accept=".ifc" onChange={handleFileUpload} />
              </label>
            </div>
          )}
        </div>

        {/* Dynamic Sidebar for Selection */}
        {selectedElement && (
          <Sidebar element={selectedElement} onClose={() => setSelectedElement(null)} />
        )}

        {/* AI Analysis Overlay */}
        {showAI && (
          <AIPanel 
            summary={modelSummary} 
            onClose={() => setShowAI(false)} 
            isLoading={isLoading}
          />
        )}
      </main>

      {/* Status Bar */}
      <footer className="h-8 bg-gray-900 border-t border-gray-800 flex items-center px-4 text-xs text-gray-500 justify-between">
        <div className="flex gap-4">
          <span>{selectedFile ? `File: ${selectedFile.name}` : 'No file loaded'}</span>
          <span>FPS: 60</span>
        </div>
        <div>
          <span>BIM Vision AI v1.0.0</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
