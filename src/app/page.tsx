"use client"
import React, { useCallback, useState, useRef } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  Node, 
  Edge, 
  addEdge, 
  useNodesState, 
  useEdgesState, 
  ReactFlowProvider, 
  NodeMouseHandler,
  useReactFlow,
  Connection,
  ConnectionMode
} from 'reactflow';
import 'reactflow/dist/style.css';
import { nodeTypes } from '../components/custom-nodes';
import { edgeTypes } from '../components/custom-edges';
import PropertiesPanel from '../components/PropertiesPanel';
import CodeDisplay from '../components/CodeDisplay';
import { serializeFlowchart } from '../lib/serialization';
import { canConnect, getConnectionColor, getConnectionLabel } from '../lib/componentInfo';
import { sampleModels } from '../lib/sampleModels';
import { useComponentContext } from '../contexts/ComponentContext';

const initialNodes: Node[] = [];
const initialEdges: Edge[] = [];

function FlowCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [showSamples, setShowSamples] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { project } = useReactFlow();
  const { hoveredComponent } = useComponentContext();

  const onConnect = useCallback((params: Connection) => {
    // Validate connection
    const sourceNode = nodes.find(n => n.id === params.source);
    const targetNode = nodes.find(n => n.id === params.target);
    
    if (sourceNode && targetNode && params.source && params.target) {
      const sourceType = sourceNode.data?.type;
      const targetType = targetNode.data?.type;
      
      if (canConnect(sourceType, targetType)) {
        const newEdge: Edge = {
          id: `e${params.source}-${params.target}`,
          source: params.source,
          target: params.target,
          sourceHandle: params.sourceHandle || null,
          targetHandle: params.targetHandle || null,
          type: 'animated',
          data: { sourceType, targetType }
        };
        setEdges((eds) => addEdge(newEdge, eds));
      } else {
        // Show error for invalid connection
        alert(`Cannot connect ${sourceNode.data?.label} to ${targetNode.data?.label}. Check the component descriptions for valid connections.`);
      }
    }
  }, [nodes, setEdges]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type || !reactFlowBounds) {
        return;
      }

      const position = project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { 
          label: type.charAt(0).toUpperCase() + type.slice(1).replace(/([A-Z])/g, ' $1'),
          type 
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [project, setNodes]
  );

  const onNodeClick: NodeMouseHandler = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const onNodeUpdate = useCallback((nodeId: string, data: any) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data };
        }
        return node;
      })
    );
  }, [setNodes]);

  const handleGenerateCode = useCallback(async () => {
    if (nodes.length === 0) {
      setError('Please add some components to the canvas before generating code.');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const serialized = serializeFlowchart(nodes, edges);
      
      const response = await fetch('/api/generate-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ model: serialized }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate code');
      }

      setGeneratedCode(data.code);
    } catch (err) {
      console.error('Code generation error:', err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsGenerating(false);
    }
  }, [nodes, edges]);

  const handleDeleteSelected = useCallback(() => {
    const selectedNodes = nodes.filter(node => node.selected);
    const selectedNodeIds = selectedNodes.map(node => node.id);
    
    // Remove selected nodes
    setNodes((nds) => nds.filter(node => !selectedNodeIds.includes(node.id)));
    
    // Remove edges connected to selected nodes
    setEdges((eds) => eds.filter(edge => 
      !selectedNodeIds.includes(edge.source) && !selectedNodeIds.includes(edge.target)
    ));
    
    // Clear selection
    setSelectedNode(null);
  }, [nodes, setNodes, setEdges]);

  const handleSelectAll = useCallback(() => {
    setNodes((nds) => nds.map(node => ({ ...node, selected: true })));
  }, [setNodes]);

  const handleClearSelection = useCallback(() => {
    setNodes((nds) => nds.map(node => ({ ...node, selected: false })));
    setSelectedNode(null);
  }, [setNodes]);

  const handleLoadSample = useCallback((sample: typeof sampleModels[0]) => {
    setNodes(sample.nodes);
    setEdges(sample.edges);
    setSelectedNode(null);
    setShowSamples(false);
  }, [setNodes, setEdges]);

  const handleClearCanvas = useCallback(() => {
    setNodes([]);
    setEdges([]);
    setSelectedNode(null);
  }, [setNodes, setEdges]);

  const handleCloseCodeDisplay = useCallback(() => {
    setGeneratedCode(null);
  }, []);

  return (
    <div className="h-full w-full relative">
      <div ref={reactFlowWrapper} className="h-full w-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDragOver={onDragOver}
          onDrop={onDrop}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          connectionMode={ConnectionMode.Loose}
          fitView
          deleteKeyCode="Backspace"
          multiSelectionKeyCode="Meta"
          selectionKeyCode="Meta"
          onNodesDelete={handleDeleteSelected}
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>
      
      {/* Top toolbar */}
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        <button
          onClick={handleGenerateCode}
          disabled={isGenerating || nodes.length === 0}
          className={`px-4 py-2 rounded-lg font-medium transition-colors shadow-lg ${
            isGenerating || nodes.length === 0
              ? 'bg-neutral-600 text-neutral-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {isGenerating ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Generating...
            </div>
          ) : (
            'Generate Code'
          )}
        </button>
        <button
          onClick={() => setShowSamples(!showSamples)}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors shadow-lg"
        >
          Load Sample
        </button>
        <button
          onClick={handleClearCanvas}
          className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors shadow-lg"
        >
          Clear Canvas
        </button>
        <button
          onClick={handleSelectAll}
          className="px-4 py-2 bg-neutral-700 hover:bg-neutral-600 text-white rounded-lg font-medium transition-colors shadow-lg"
        >
          Select All
        </button>
        <button
          onClick={handleClearSelection}
          className="px-4 py-2 bg-neutral-700 hover:bg-neutral-600 text-white rounded-lg font-medium transition-colors shadow-lg"
        >
          Clear Selection
        </button>
        <button
          onClick={handleDeleteSelected}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors shadow-lg"
        >
          Delete Selected
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className="absolute top-16 left-4 z-20 bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg max-w-md">
          <div className="flex items-center gap-2">
            <span>⚠️</span>
            <span className="text-sm">{error}</span>
            <button
              onClick={() => setError(null)}
              className="ml-auto text-white hover:text-red-200"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Sample models panel */}
      {showSamples && (
        <div className="absolute top-16 left-4 z-20 w-80 bg-neutral-800 border border-neutral-700 rounded-lg shadow-xl p-4">
          <h3 className="text-lg font-semibold text-neutral-200 mb-3">Sample Models</h3>
          <div className="space-y-3">
            {sampleModels.map((sample) => (
              <div key={sample.name} className="p-3 bg-neutral-700 rounded-lg border border-neutral-600">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-neutral-200">{sample.name}</h4>
                  <span className={`text-xs px-2 py-1 rounded ${
                    sample.difficulty === 'beginner' ? 'bg-green-600 text-white' :
                    sample.difficulty === 'intermediate' ? 'bg-yellow-600 text-white' :
                    'bg-red-600 text-white'
                  }`}>
                    {sample.difficulty}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 mb-3">{sample.description}</p>
                <button
                  onClick={() => handleLoadSample(sample)}
                  className="w-full px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
                >
                  Load Model
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowSamples(false)}
            className="w-full mt-3 px-3 py-2 bg-neutral-700 hover:bg-neutral-600 text-white rounded transition-colors"
          >
            Close
          </button>
        </div>
      )}

      {/* Properties panel - always visible */}
      <div className="absolute top-4 right-4 w-64 z-10">
        <PropertiesPanel 
          selectedNode={selectedNode} 
          hoveredComponent={hoveredComponent}
          onNodeUpdate={onNodeUpdate} 
        />
      </div>

      {/* Code display modal */}
      {generatedCode && (
        <CodeDisplay 
          code={generatedCode} 
          onClose={handleCloseCodeDisplay} 
        />
      )}

      {/* Connection guidance */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center text-neutral-500">
            <div className="text-2xl mb-4">🎯</div>
            <div className="text-lg font-medium mb-2">Welcome to Visual AI Model Builder!</div>
            <div className="text-sm space-y-1">
              <div>1. Drag components from the left sidebar</div>
              <div>2. Connect them by dragging between handles</div>
              <div>3. Click components to edit properties</div>
              <div>4. Try loading a sample model to get started</div>
              <div>5. Click "Generate Code" to create PyTorch implementation</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <ReactFlowProvider>
      <FlowCanvas />
    </ReactFlowProvider>
  );
} 