"use client"
import React, { useState } from 'react';
import Editor from '@monaco-editor/react';

interface CodeDisplayProps {
  code: string;
  onClose: () => void;
}

export default function CodeDisplay({ code, onClose }: CodeDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transformer_model.py';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-neutral-900 rounded-lg shadow-2xl w-full max-w-6xl h-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-neutral-700">
          <h2 className="text-xl font-semibold text-neutral-200">Generated PyTorch Code</h2>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                copied 
                  ? 'bg-green-600 text-white' 
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
            >
              Download
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-neutral-700 hover:bg-neutral-600 text-white rounded-lg font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>

        {/* Code Editor */}
        <div className="flex-1 p-4">
          <Editor
            height="100%"
            defaultLanguage="python"
            value={code}
            theme="vs-dark"
            options={{
              readOnly: false,
              minimap: { enabled: true },
              fontSize: 14,
              lineNumbers: 'on',
              roundedSelection: false,
              scrollBeyondLastLine: false,
              automaticLayout: true,
              wordWrap: 'on',
              folding: true,
              showFoldingControls: 'always',
            }}
          />
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-700 bg-neutral-800">
          <div className="text-sm text-neutral-400">
            <p>💡 You can edit the code directly in this editor. Use the Copy or Download buttons to save your changes.</p>
            <p className="mt-1">🚀 The generated code is ready to run with PyTorch. Make sure you have torch installed: <code className="bg-neutral-700 px-2 py-1 rounded">pip install torch</code></p>
          </div>
        </div>
      </div>
    </div>
  );
} 