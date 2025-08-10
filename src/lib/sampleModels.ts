import { Node, Edge } from 'reactflow';

export interface SampleModel {
  name: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  nodes: Node[];
  edges: Edge[];
}

export const sampleModels: SampleModel[] = [
  {
    name: 'Basic Encoder',
    description: 'A simple Transformer encoder for understanding text',
    difficulty: 'beginner',
    nodes: [
      {
        id: 'inputEmbedding-1',
        type: 'inputEmbedding',
        position: { x: 200, y: 100 },
        data: {
          label: 'Input Embedding',
          type: 'inputEmbedding',
          parameters: { vocab_size: 30000, d_model: 512 }
        }
      },
      {
        id: 'positionalEncoding-1',
        type: 'positionalEncoding',
        position: { x: 200, y: 300 },
        data: {
          label: 'Positional Encoding',
          type: 'positionalEncoding',
          parameters: { d_model: 512, max_seq_length: 5000 }
        }
      },
      {
        id: 'multiHeadAttention-1',
        type: 'multiHeadAttention',
        position: { x: 200, y: 500 },
        data: {
          label: 'Multi-Head Attention',
          type: 'multiHeadAttention',
          parameters: { d_model: 512, num_heads: 8, dropout: 0.1 }
        }
      },
      {
        id: 'addNorm-1',
        type: 'addNorm',
        position: { x: 200, y: 700 },
        data: {
          label: 'Add & Norm',
          type: 'addNorm',
          parameters: { d_model: 512, eps: 1e-6 }
        }
      },
      {
        id: 'feedForward-1',
        type: 'feedForward',
        position: { x: 200, y: 900 },
        data: {
          label: 'Feed Forward',
          type: 'feedForward',
          parameters: { d_model: 512, d_ff: 2048, dropout: 0.1 }
        }
      },
      {
        id: 'addNorm-2',
        type: 'addNorm',
        position: { x: 200, y: 1100 },
        data: {
          label: 'Add & Norm',
          type: 'addNorm',
          parameters: { d_model: 512, eps: 1e-6 }
        }
      }
    ],
    edges: [
      {
        id: 'e1-2',
        source: 'inputEmbedding-1',
        target: 'positionalEncoding-1',
        type: 'animated',
        data: { sourceType: 'inputEmbedding', targetType: 'positionalEncoding' }
      },
      {
        id: 'e2-3',
        source: 'positionalEncoding-1',
        target: 'multiHeadAttention-1',
        type: 'animated',
        data: { sourceType: 'positionalEncoding', targetType: 'multiHeadAttention' }
      },
      {
        id: 'e3-4',
        source: 'multiHeadAttention-1',
        target: 'addNorm-1',
        type: 'animated',
        data: { sourceType: 'multiHeadAttention', targetType: 'addNorm' }
      },
      {
        id: 'e4-5',
        source: 'addNorm-1',
        target: 'feedForward-1',
        type: 'animated',
        data: { sourceType: 'addNorm', targetType: 'feedForward' }
      },
      {
        id: 'e5-6',
        source: 'feedForward-1',
        target: 'addNorm-2',
        type: 'animated',
        data: { sourceType: 'feedForward', targetType: 'addNorm' }
      }
    ]
  },
  {
    name: 'Language Model',
    description: 'A complete language model with output processing',
    difficulty: 'intermediate',
    nodes: [
      {
        id: 'inputEmbedding-1',
        type: 'inputEmbedding',
        position: { x: 200, y: 100 },
        data: {
          label: 'Input Embedding',
          type: 'inputEmbedding',
          parameters: { vocab_size: 30000, d_model: 512 }
        }
      },
      {
        id: 'positionalEncoding-1',
        type: 'positionalEncoding',
        position: { x: 200, y: 300 },
        data: {
          label: 'Positional Encoding',
          type: 'positionalEncoding',
          parameters: { d_model: 512, max_seq_length: 5000 }
        }
      },
      {
        id: 'maskedMultiHeadAttention-1',
        type: 'maskedMultiHeadAttention',
        position: { x: 200, y: 500 },
        data: {
          label: 'Masked Multi-Head Attention',
          type: 'maskedMultiHeadAttention',
          parameters: { d_model: 512, num_heads: 8, dropout: 0.1 }
        }
      },
      {
        id: 'addNorm-1',
        type: 'addNorm',
        position: { x: 200, y: 700 },
        data: {
          label: 'Add & Norm',
          type: 'addNorm',
          parameters: { d_model: 512, eps: 1e-6 }
        }
      },
      {
        id: 'feedForward-1',
        type: 'feedForward',
        position: { x: 200, y: 900 },
        data: {
          label: 'Feed Forward',
          type: 'feedForward',
          parameters: { d_model: 512, d_ff: 2048, dropout: 0.1 }
        }
      },
      {
        id: 'addNorm-2',
        type: 'addNorm',
        position: { x: 200, y: 1100 },
        data: {
          label: 'Add & Norm',
          type: 'addNorm',
          parameters: { d_model: 512, eps: 1e-6 }
        }
      },
      {
        id: 'linear-1',
        type: 'linear',
        position: { x: 200, y: 1300 },
        data: {
          label: 'Linear',
          type: 'linear',
          parameters: { in_features: 512, out_features: 30000 }
        }
      },
      {
        id: 'softmax-1',
        type: 'softmax',
        position: { x: 200, y: 1500 },
        data: {
          label: 'Softmax',
          type: 'softmax',
          parameters: { dim: -1 }
        }
      }
    ],
    edges: [
      {
        id: 'e1-2',
        source: 'inputEmbedding-1',
        target: 'positionalEncoding-1',
        type: 'animated',
        data: { sourceType: 'inputEmbedding', targetType: 'positionalEncoding' }
      },
      {
        id: 'e2-3',
        source: 'positionalEncoding-1',
        target: 'maskedMultiHeadAttention-1',
        type: 'animated',
        data: { sourceType: 'positionalEncoding', targetType: 'maskedMultiHeadAttention' }
      },
      {
        id: 'e3-4',
        source: 'maskedMultiHeadAttention-1',
        target: 'addNorm-1',
        type: 'animated',
        data: { sourceType: 'maskedMultiHeadAttention', targetType: 'addNorm' }
      },
      {
        id: 'e4-5',
        source: 'addNorm-1',
        target: 'feedForward-1',
        type: 'animated',
        data: { sourceType: 'addNorm', targetType: 'feedForward' }
      },
      {
        id: 'e5-6',
        source: 'feedForward-1',
        target: 'addNorm-2',
        type: 'animated',
        data: { sourceType: 'feedForward', targetType: 'addNorm' }
      },
      {
        id: 'e6-7',
        source: 'addNorm-2',
        target: 'linear-1',
        type: 'animated',
        data: { sourceType: 'addNorm', targetType: 'linear' }
      },
      {
        id: 'e7-8',
        source: 'linear-1',
        target: 'softmax-1',
        type: 'animated',
        data: { sourceType: 'linear', targetType: 'softmax' }
      }
    ]
  }
]; 