"use client"
import React from 'react';
import { componentInfo, ComponentInfo } from '../lib/componentInfo';
import HelpTooltip from './HelpTooltip';

interface ComponentPaletteProps {
  onDragStart: (event: React.DragEvent, nodeType: string) => void;
  onComponentHover: (info: ComponentInfo | null) => void;
}

// Group components by typical order
const componentGroups = [
  {
    title: 'Input Processing',
    components: ['inputEmbedding', 'positionalEncoding']
  },
  {
    title: 'Core Transformer',
    components: ['multiHeadAttention', 'maskedMultiHeadAttention', 'feedForward', 'addNorm']
  },
  {
    title: 'Output Processing',
    components: ['linear', 'softmax']
  }
];

export default function ComponentPalette({ onDragStart, onComponentHover }: ComponentPaletteProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-neutral-200 mb-2">Components</h2>
        <p className="text-xs text-neutral-400 mb-4">
          Drag components to the canvas. Hover for detailed information.
        </p>
      </div>
      
      {componentGroups.map((group) => (
        <div key={group.title} className="space-y-2">
          <h3 className="text-sm font-medium text-neutral-300 border-b border-neutral-700 pb-1">
            {group.title}
          </h3>
          <div className="space-y-2">
            {group.components.map((componentType) => {
              const info = componentInfo[componentType];
              if (!info) return null;
              
              return (
                <HelpTooltip key={componentType} componentType={componentType} onHover={onComponentHover}>
                  <div
                    draggable
                    onDragStart={(event) => onDragStart(event, componentType)}
                    className="w-full p-3 bg-neutral-800 rounded-lg border border-neutral-700 cursor-grab hover:bg-neutral-700 hover:border-neutral-600 active:cursor-grabbing active:scale-95 transition-all duration-200 ease-in-out transform hover:shadow-md group"
                  >
                    <div className="space-y-2">
                      {/* Header with label and order */}
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-neutral-100">{info.label}</div>
                        <div className="text-xs text-neutral-500 group-hover:text-neutral-300 transition-colors">
                          #{info.typicalOrder}
                        </div>
                      </div>
                      
                      {/* Description */}
                      <div className="text-xs text-neutral-400">{info.description}</div>
                      
                      {/* Quick summary
                      <div className="space-y-1">
                        {info.parameters.slice(0, 2).map((param) => (
                          <div key={param.key} className="flex items-center justify-between text-xs">
                            <span className="text-neutral-500">{param.label}:</span>
                            <span className="text-neutral-300 font-mono">
                              {param.default}
                              {param.unit && <span className="text-neutral-500 ml-1">{param.unit}</span>}
                            </span>
                          </div>
                        ))}
                        {info.parameters.length > 2 && (
                          <div className="text-xs text-neutral-500 italic">
                            +{info.parameters.length - 2} more parameters
                          </div>
                        )}
                      </div> */}
                      
                      {/* Quick tip
                      <div className="text-xs text-blue-300 italic leading-tight">
                        💡 {info.beginnerTip.substring(0, 60)}...
                      </div> */}
                    </div>
                  </div>
                </HelpTooltip>
              );
            })}
          </div>
        </div>
      ))}
      
      <div className="pt-4 border-t border-neutral-700">
        <h3 className="text-sm font-medium text-neutral-300 mb-2">Quick Tips</h3>
        <div className="text-xs text-neutral-400 space-y-1">
          <div>• Start with Input Embedding</div>
          <div>• Add Positional Encoding next</div>
          <div>• Use Multi-Head Attention for relationships</div>
          <div>• End with Linear + Softmax for output</div>
        </div>
      </div>
    </div>
  );
} 