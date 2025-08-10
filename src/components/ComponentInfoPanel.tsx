"use client"
import React from 'react';
import { ComponentInfo } from '../lib/componentInfo';
import { componentInfo } from '../lib/componentInfo';

interface ComponentInfoPanelProps {
  hoveredComponent: ComponentInfo | null;
}

export default function ComponentInfoPanel({ hoveredComponent }: ComponentInfoPanelProps) {
  if (!hoveredComponent) {
    return (
      <div className="p-4 bg-neutral-800 rounded-lg border border-neutral-700 shadow-lg">
        <h3 className="text-sm font-medium text-neutral-300 mb-2">Component Info</h3>
        <p className="text-xs text-neutral-500">Hover over a component in the palette to see detailed information</p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-neutral-800 rounded-lg border border-neutral-700 shadow-lg">
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-medium text-neutral-300 mb-1">{hoveredComponent.label}</h3>
          <p className="text-xs text-neutral-400">{hoveredComponent.description}</p>
        </div>
        
        <div>
          <h4 className="text-xs font-medium text-neutral-300 mb-1">What it does:</h4>
          <p className="text-xs text-neutral-400 leading-relaxed">{hoveredComponent.detailedExplanation}</p>
        </div>
        
        <div>
          <h4 className="text-xs font-medium text-neutral-300 mb-1">Beginner Tip:</h4>
          <p className="text-xs text-blue-300 italic">{hoveredComponent.beginnerTip}</p>
        </div>
        
        <div>
          <h4 className="text-xs font-medium text-neutral-300 mb-1">Advanced Tip:</h4>
          <p className="text-xs text-green-300 italic">{hoveredComponent.advancedTip}</p>
        </div>
        
        <div>
          <h4 className="text-xs font-medium text-neutral-300 mb-1">Example:</h4>
          <p className="text-xs text-neutral-400 font-mono bg-neutral-900 p-2 rounded">{hoveredComponent.exampleUsage}</p>
        </div>
        
        <div>
          <h4 className="text-xs font-medium text-neutral-300 mb-1">Key Parameters:</h4>
          <div className="space-y-1">
            {hoveredComponent.parameters.map((param) => (
              <div key={param.key} className="flex justify-between items-center text-xs">
                <span className="text-neutral-400">{param.label}:</span>
                <span className="text-neutral-300 font-mono">
                  {param.default}
                  {param.unit && <span className="text-neutral-500 ml-1">{param.unit}</span>}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-xs font-medium text-neutral-300 mb-1">Can connect to:</h4>
          <div className="flex flex-wrap gap-1">
            {hoveredComponent.canConnectTo.map((targetType) => {
              const targetInfo = componentInfo[targetType];
              return (
                <span
                  key={targetType}
                  className="text-xs px-2 py-1 bg-neutral-700 rounded border border-neutral-600"
                >
                  {targetInfo?.label || targetType}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
} 