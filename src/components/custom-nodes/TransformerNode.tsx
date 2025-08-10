"use client"
import React, { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { componentInfo } from '../../lib/componentInfo';

interface TransformerNodeData {
  label: string;
  type: string;
  parameters?: Record<string, any>;
}

const nodeStyles = {
  inputEmbedding: 'bg-blue-600 border-blue-500 hover:bg-blue-500',
  positionalEncoding: 'bg-purple-600 border-purple-500 hover:bg-purple-500',
  multiHeadAttention: 'bg-green-600 border-green-500 hover:bg-green-500',
  maskedMultiHeadAttention: 'bg-orange-600 border-orange-500 hover:bg-orange-500',
  feedForward: 'bg-red-600 border-red-500 hover:bg-red-500',
  addNorm: 'bg-yellow-600 border-yellow-500 hover:bg-yellow-500',
  linear: 'bg-indigo-600 border-indigo-500 hover:bg-indigo-500',
  softmax: 'bg-pink-600 border-pink-500 hover:bg-pink-500',
};

function TransformerNode({ data, selected }: NodeProps<TransformerNodeData>) {
  const style = nodeStyles[data.type as keyof typeof nodeStyles] || 'bg-gray-600 border-gray-500 hover:bg-gray-500';
  const info = componentInfo[data.type];
  const currentParams = data.parameters || {};
  
  const baseClasses = `px-4 py-3 rounded-lg border-2 ${style} text-white shadow-lg min-w-[160px] transition-all duration-200 ease-in-out`;
  const selectedClasses = selected ? 'ring-4 ring-blue-400 ring-opacity-50 scale-105 shadow-xl' : '';
  const finalClasses = `${baseClasses} ${selectedClasses}`;

  // Get key parameters to display
  const keyParams = info?.parameters.slice(0, 2) || [];

  return (
    <div className={finalClasses}>
      <Handle 
        type="target" 
        position={Position.Top} 
        className="w-3 h-3 bg-white border-2 border-gray-800 hover:bg-blue-200 transition-colors duration-150" 
      />
      
      {/* Main label */}
      <div className="text-sm font-medium text-center mb-2">{data.label}</div>
      
      {/* Key parameters display */}
      {keyParams.length > 0 && (
        <div className="space-y-1 mb-2">
          {keyParams.map((param) => (
            <div key={param.key} className="flex justify-between items-center text-xs">
              <span className="text-white/80">{param.label}:</span>
              <span className="font-mono text-white/90">
                {currentParams[param.key] ?? param.default}
                {param.unit && <span className="text-white/60 ml-1">{param.unit}</span>}
              </span>
            </div>
          ))}
        </div>
      )}
      
      {/* Component type indicator */}
      <div className="text-xs text-white/60 text-center border-t border-white/20 pt-1">
        {data.type.replace(/([A-Z])/g, ' $1').trim()}
      </div>
      
      <Handle 
        type="source" 
        position={Position.Bottom} 
        className="w-3 h-3 bg-white border-2 border-gray-800 hover:bg-blue-200 transition-colors duration-150" 
      />
    </div>
  );
}

export default memo(TransformerNode); 