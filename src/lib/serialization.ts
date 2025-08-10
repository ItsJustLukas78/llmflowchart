import { Node, Edge } from 'reactflow';

export interface SerializedModel {
  nodes: Array<{
    id: string;
    type: string;
    label: string;
    parameters: Record<string, any>;
    position: { x: number; y: number };
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
  }>;
  metadata: {
    modelType: 'transformer';
    createdAt: string;
    version: string;
  };
}

export function serializeFlowchart(nodes: Node[], edges: Edge[]): SerializedModel {
  const serializedNodes = nodes.map((node) => ({
    id: node.id,
    type: node.data?.type || 'unknown',
    label: node.data?.label || 'Unknown Node',
    parameters: node.data?.parameters || {},
    position: node.position,
  }));

  const serializedEdges = edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
  }));

  return {
    nodes: serializedNodes,
    edges: serializedEdges,
    metadata: {
      modelType: 'transformer',
      createdAt: new Date().toISOString(),
      version: '1.0.0',
    },
  };
}

export function deserializeFlowchart(serialized: SerializedModel): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = serialized.nodes.map((node) => ({
    id: node.id,
    type: node.type,
    position: node.position,
    data: {
      label: node.label,
      type: node.type,
      parameters: node.parameters,
    },
  }));

  const edges: Edge[] = serialized.edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    type: 'default',
  }));

  return { nodes, edges };
} 