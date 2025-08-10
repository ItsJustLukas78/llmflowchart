"use client"
import React from 'react';
import { Node } from 'reactflow';
import { componentInfo, ComponentInfo } from '../lib/componentInfo';

interface PropertiesPanelProps {
  selectedNode: Node | null;
  hoveredComponent: ComponentInfo | null;
  onNodeUpdate: (nodeId: string, data: any) => void;
}

export default function PropertiesPanel({ selectedNode, hoveredComponent, onNodeUpdate }: PropertiesPanelProps) {
  // Show hover info when hovering over palette components
  if (hoveredComponent) {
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

  // Show node properties when a node is selected
  if (selectedNode) {
    const nodeType = selectedNode.data?.type;
    const info = componentInfo[nodeType];
    const currentParams = selectedNode.data?.parameters || {};

    if (!info) {
      return (
        <div className="p-4 bg-neutral-800 rounded-lg border border-neutral-700 shadow-lg">
          <h3 className="text-sm font-medium text-neutral-300 mb-2">Properties</h3>
          <p className="text-xs text-neutral-500">Unknown component type</p>
        </div>
      );
    }

    const handleParameterChange = (key: string, value: any) => {
      const newData = {
        ...selectedNode.data,
        parameters: {
          ...currentParams,
          [key]: value,
        },
      };
      onNodeUpdate(selectedNode.id, newData);
    };

    return (
      <div className="p-4 bg-neutral-800 rounded-lg border border-neutral-700 shadow-lg">
        <div className="mb-4">
          <h3 className="text-sm font-medium text-neutral-300 mb-1">{info.label}</h3>
          <p className="text-xs text-neutral-400 mb-2">{info.description}</p>
          <div className="text-xs text-blue-300 italic">{info.beginnerTip}</div>
        </div>
        
        {/* Quick parameter summary */}
        <div className="mb-4 p-3 bg-neutral-700 rounded border border-neutral-600">
          <h4 className="text-xs font-medium text-neutral-300 mb-2">Current Values</h4>
          <div className="flex flex-col gap-2 text-xs">
            {info.parameters.map((param) => (
              <div key={param.key} className="flex">
                <span className="text-neutral-400 w-1/2">{param.label}:</span>
                <span className="text-neutral-200 font-mono w-1/2">
                  {currentParams[param.key] ?? param.default}
                  {param.unit && <span className="text-neutral-500 ml-1">{param.unit}</span>}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Detailed parameter editing */}
        <div className="space-y-3">
          <h4 className="text-xs font-medium text-neutral-300">Edit Parameters</h4>
          {info.parameters.map((param) => (
            <div key={param.key}>
              <label className="block text-xs text-neutral-400 mb-1">
                {param.label}
                {param.unit && <span className="text-neutral-500 ml-1">({param.unit})</span>}
              </label>
              <input
                type={param.type}
                value={currentParams[param.key] ?? param.default}
                onChange={(e) => handleParameterChange(param.key, param.type === 'number' ? Number(e.target.value) : e.target.value)}
                step={param.step}
                min={param.min}
                max={param.max}
                className="w-full px-2 py-1 text-sm bg-neutral-700 border border-neutral-600 rounded text-neutral-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200"
              />
              <div className="flex justify-between text-xs text-neutral-500 mt-1">
                <span>{param.description}</span>
                {param.min !== undefined && param.max !== undefined && (
                  <span className="text-neutral-400">
                    {param.min} - {param.max}
                  </span>
                )}
              </div>
              {param.beginnerTip && (
                <div className="text-xs text-blue-300 italic mt-1">{param.beginnerTip}</div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-3 border-t border-neutral-700">
          <h4 className="text-xs font-medium text-neutral-300 mb-2">Advanced Tip</h4>
          <p className="text-xs text-green-300 italic">{info.advancedTip}</p>
        </div>
        
        {/* Connection info */}
        <div className="mt-3 pt-3 border-t border-neutral-700">
          <h4 className="text-xs font-medium text-neutral-300 mb-2">Valid Connections</h4>
          <div className="flex flex-wrap gap-1">
            {info.canConnectTo.map((targetType) => {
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
    );
  }

  // Show instructions when nothing is selected or hovered
  return (
    <div className="p-4 bg-neutral-800 rounded-lg border border-neutral-700 shadow-lg">
      <h3 className="text-sm font-medium text-neutral-300 mb-2">Properties</h3>
      <p className="text-xs text-neutral-500 mb-3">Select a node to edit its properties</p>
      <div className="text-xs text-neutral-400 space-y-1">
        <div>⌘ + Click: Multi-select</div>
        <div>⌘ + A: Select all</div>
        <div>Backspace: Delete selected</div>
      </div>
      <div className="mt-4 pt-3 border-t border-neutral-700">
        <h4 className="text-xs font-medium text-neutral-300 mb-2">Quick Tips</h4>
        <div className="text-xs text-neutral-400 space-y-1">
          <div>• Hover over components in the palette for details</div>
          <div>• Start with Input Embedding</div>
          <div>• Add Positional Encoding next</div>
          <div>• Use Multi-Head Attention for relationships</div>
          <div>• End with Linear + Softmax for output</div>
        </div>
      </div>
    </div>
  );
} 