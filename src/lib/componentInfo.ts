export interface ComponentInfo {
  type: string;
  label: string;
  description: string;
  detailedExplanation: string;
  parameters: ParameterInfo[];
  canConnectTo: string[];
  typicalOrder: number;
  beginnerTip: string;
  advancedTip: string;
  exampleUsage: string;
}

export interface ParameterInfo {
  key: string;
  label: string;
  description: string;
  type: string;
  default: number;
  step?: number;
  min?: number;
  max?: number;
  unit?: string;
  beginnerTip?: string;
}

export const componentInfo: Record<string, ComponentInfo> = {
  inputEmbedding: {
    type: 'inputEmbedding',
    label: 'Input Embedding',
    description: 'Converts input tokens to vectors',
    detailedExplanation: 'The Input Embedding layer converts each token (word/subword) in your input sequence into a high-dimensional vector representation. This is the first step in processing text through the Transformer. Think of it as translating words into a language the model can understand.',
    parameters: [
      {
        key: 'vocab_size',
        label: 'Vocabulary Size',
        description: 'Number of unique tokens in your vocabulary',
        type: 'number',
        default: 30000,
        min: 1000,
        max: 100000,
        unit: 'tokens',
        beginnerTip: 'This should match the size of your tokenizer vocabulary'
      },
      {
        key: 'd_model',
        label: 'Model Dimension',
        description: 'Size of the embedding vectors',
        type: 'number',
        default: 512,
        min: 64,
        max: 4096,
        unit: 'dimensions',
        beginnerTip: 'Larger values capture more information but require more computation'
      }
    ],
    canConnectTo: ['positionalEncoding', 'multiHeadAttention', 'linear'],
    typicalOrder: 1,
    beginnerTip: 'This is always the first component in a Transformer model. It converts your text input into numbers the model can process.',
    advancedTip: 'Consider using pre-trained embeddings or subword tokenization for better performance.',
    exampleUsage: 'Input: "Hello world" → Output: [0.1, -0.3, 0.8, ...] (512-dimensional vectors)'
  },

  positionalEncoding: {
    type: 'positionalEncoding',
    label: 'Positional Encoding',
    description: 'Adds position information to embeddings',
    detailedExplanation: 'Since Transformers process all tokens simultaneously, they need to know the order of tokens in the sequence. Positional Encoding adds this information using mathematical functions (usually sine and cosine) that encode position as additional features.',
    parameters: [
      {
        key: 'd_model',
        label: 'Model Dimension',
        description: 'Must match the embedding dimension',
        type: 'number',
        default: 512,
        min: 64,
        max: 4096,
        unit: 'dimensions',
        beginnerTip: 'This should be the same as your embedding dimension'
      },
      {
        key: 'max_seq_length',
        label: 'Max Sequence Length',
        description: 'Maximum number of tokens in a sequence',
        type: 'number',
        default: 5000,
        min: 100,
        max: 100000,
        unit: 'tokens',
        beginnerTip: 'Choose based on your longest expected input'
      }
    ],
    canConnectTo: ['multiHeadAttention', 'addNorm'],
    typicalOrder: 2,
    beginnerTip: 'This component adds information about where each word appears in the sentence. It helps the model understand word order.',
    advancedTip: 'Consider learned positional encodings or relative positional encodings for better performance on long sequences.',
    exampleUsage: 'Input: [0.1, -0.3, 0.8, ...] → Output: [0.1+0.01, -0.3+0.02, 0.8+0.03, ...] (with position info)'
  },

  multiHeadAttention: {
    type: 'multiHeadAttention',
    label: 'Multi-Head Attention',
    description: 'Self-attention mechanism for understanding relationships',
    detailedExplanation: 'Multi-Head Attention is the core innovation of Transformers. It allows the model to focus on different parts of the input sequence when processing each token. Each "head" can learn to attend to different types of relationships (e.g., subject-verb, adjective-noun).',
    parameters: [
      {
        key: 'd_model',
        label: 'Model Dimension',
        description: 'Input and output dimension',
        type: 'number',
        default: 512,
        min: 64,
        max: 4096,
        unit: 'dimensions',
        beginnerTip: 'Should match the dimension of incoming vectors'
      },
      {
        key: 'num_heads',
        label: 'Number of Heads',
        description: 'Number of attention mechanisms',
        type: 'number',
        default: 8,
        min: 1,
        max: 64,
        unit: 'heads',
        beginnerTip: 'More heads can learn different types of relationships'
      },
      {
        key: 'dropout',
        label: 'Dropout Rate',
        description: 'Probability of dropping connections during training',
        type: 'number',
        default: 0.1,
        step: 0.05,
        min: 0,
        max: 0.5,
        unit: 'probability',
        beginnerTip: 'Helps prevent overfitting. 0.1 is a good starting value.'
      }
    ],
    canConnectTo: ['addNorm', 'feedForward', 'multiHeadAttention'],
    typicalOrder: 3,
    beginnerTip: 'This component helps the model understand how words relate to each other. For example, it can learn that "it" refers to "cat" in "The cat sat because it was tired."',
    advancedTip: 'Experiment with different numbers of heads. Each head can specialize in different types of relationships.',
    exampleUsage: 'Input: [word1, word2, word3, ...] → Output: [word1_with_context, word2_with_context, ...] (each word now "knows" about other words)'
  },

  maskedMultiHeadAttention: {
    type: 'maskedMultiHeadAttention',
    label: 'Masked Multi-Head Attention',
    description: 'Self-attention that cannot see future tokens',
    detailedExplanation: 'Similar to Multi-Head Attention, but with a crucial difference: it cannot "see" future tokens in the sequence. This is essential for language generation tasks where the model should only use information from previous tokens to predict the next one.',
    parameters: [
      {
        key: 'd_model',
        label: 'Model Dimension',
        description: 'Input and output dimension',
        type: 'number',
        default: 512,
        min: 64,
        max: 4096,
        unit: 'dimensions',
        beginnerTip: 'Should match the dimension of incoming vectors'
      },
      {
        key: 'num_heads',
        label: 'Number of Heads',
        description: 'Number of attention mechanisms',
        type: 'number',
        default: 8,
        min: 1,
        max: 64,
        unit: 'heads',
        beginnerTip: 'More heads can learn different types of relationships'
      },
      {
        key: 'dropout',
        label: 'Dropout Rate',
        description: 'Probability of dropping connections during training',
        type: 'number',
        default: 0.1,
        step: 0.05,
        min: 0,
        max: 0.5,
        unit: 'probability',
        beginnerTip: 'Helps prevent overfitting. 0.1 is a good starting value.'
      }
    ],
    canConnectTo: ['addNorm', 'feedForward'],
    typicalOrder: 3,
    beginnerTip: 'This component is used in decoder layers where the model generates text one word at a time. It prevents "cheating" by looking at future words.',
    advancedTip: 'Only use this in decoder layers. Regular Multi-Head Attention is used in encoder layers.',
    exampleUsage: 'When generating "The cat sat", the model can only use "The" to predict "cat", and "The cat" to predict "sat".'
  },

  feedForward: {
    type: 'feedForward',
    label: 'Feed Forward',
    description: 'Position-wise neural network',
    detailedExplanation: 'The Feed Forward network is a simple two-layer neural network that processes each position independently. It adds non-linearity and allows the model to learn complex transformations of the attention output.',
    parameters: [
      {
        key: 'd_model',
        label: 'Model Dimension',
        description: 'Input and output dimension',
        type: 'number',
        default: 512,
        min: 64,
        max: 4096,
        unit: 'dimensions',
        beginnerTip: 'Should match the dimension of incoming vectors'
      },
      {
        key: 'd_ff',
        label: 'Feed Forward Dimension',
        description: 'Hidden layer dimension (usually 4x d_model)',
        type: 'number',
        default: 2048,
        min: 256,
        max: 16384,
        unit: 'dimensions',
        beginnerTip: 'Larger values allow more complex transformations but require more computation'
      },
      {
        key: 'dropout',
        label: 'Dropout Rate',
        description: 'Probability of dropping connections during training',
        type: 'number',
        default: 0.1,
        step: 0.05,
        min: 0,
        max: 0.5,
        unit: 'probability',
        beginnerTip: 'Helps prevent overfitting. 0.1 is a good starting value.'
      }
    ],
    canConnectTo: ['addNorm', 'linear'],
    typicalOrder: 4,
    beginnerTip: 'This component processes each word independently and allows the model to learn complex transformations.',
    advancedTip: 'The feed-forward dimension is typically 4x the model dimension for optimal performance.',
    exampleUsage: 'Input: [word1_processed, word2_processed, ...] → Output: [word1_transformed, word2_transformed, ...] (each word gets additional processing)'
  },

  addNorm: {
    type: 'addNorm',
    label: 'Add & Norm',
    description: 'Residual connection and normalization',
    detailedExplanation: 'Add & Norm combines two important techniques: residual connections (adding the input to the output) and layer normalization (scaling the activations). Residual connections help with gradient flow in deep networks, while normalization stabilizes training.',
    parameters: [
      {
        key: 'd_model',
        label: 'Model Dimension',
        description: 'Dimension to normalize over',
        type: 'number',
        default: 512,
        min: 64,
        max: 4096,
        unit: 'dimensions',
        beginnerTip: 'Should match the dimension of incoming vectors'
      },
      {
        key: 'eps',
        label: 'Epsilon',
        description: 'Small value to prevent division by zero',
        type: 'number',
        default: 1e-6,
        step: 1e-6,
        min: 1e-8,
        max: 1e-4,
        unit: '',
        beginnerTip: 'Keep the default value unless you have specific reasons to change it'
      }
    ],
    canConnectTo: ['multiHeadAttention', 'feedForward', 'linear', 'softmax'],
    typicalOrder: 5,
    beginnerTip: 'This component helps stabilize training and allows information to flow more easily through the network.',
    advancedTip: 'Layer normalization is applied before the residual connection in modern Transformer implementations.',
    exampleUsage: 'Input: [word1_processed, word2_processed, ...] → Output: [word1_normalized + original_word1, word2_normalized + original_word2, ...]'
  },

  linear: {
    type: 'linear',
    label: 'Linear',
    description: 'Linear transformation layer',
    detailedExplanation: 'A Linear layer applies a simple matrix multiplication and bias addition. It\'s used to transform vectors from one dimension to another, often as the final layer to map to vocabulary size for language modeling.',
    parameters: [
      {
        key: 'in_features',
        label: 'Input Features',
        description: 'Number of input dimensions',
        type: 'number',
        default: 512,
        min: 1,
        max: 4096,
        unit: 'dimensions',
        beginnerTip: 'Should match the dimension of incoming vectors'
      },
      {
        key: 'out_features',
        label: 'Output Features',
        description: 'Number of output dimensions',
        type: 'number',
        default: 512,
        min: 1,
        max: 100000,
        unit: 'dimensions',
        beginnerTip: 'For language modeling, this is often your vocabulary size'
      }
    ],
    canConnectTo: ['softmax', 'addNorm'],
    typicalOrder: 6,
    beginnerTip: 'This component transforms vectors to the desired output dimension. Often used as the final layer.',
    advancedTip: 'For language modeling, the output dimension should match your vocabulary size.',
    exampleUsage: 'Input: [0.1, -0.3, 0.8, ...] (512 dim) → Output: [0.2, 0.1, -0.5, ...] (vocab_size dim)'
  },

  softmax: {
    type: 'softmax',
    label: 'Softmax',
    description: 'Converts logits to probabilities',
    detailedExplanation: 'Softmax converts a vector of numbers (logits) into a probability distribution. It ensures all values are positive and sum to 1, making them suitable for classification tasks like predicting the next word.',
    parameters: [
      {
        key: 'dim',
        label: 'Dimension',
        description: 'Dimension to apply softmax over',
        type: 'number',
        default: -1,
        unit: '',
        beginnerTip: '-1 means apply to the last dimension (usually correct for language modeling)'
      }
    ],
    canConnectTo: [],
    typicalOrder: 7,
    beginnerTip: 'This component converts the model\'s output into probabilities for each possible next word.',
    advancedTip: 'Softmax is typically applied to the vocabulary dimension in language modeling.',
    exampleUsage: 'Input: [2.1, 1.3, -0.5, ...] → Output: [0.4, 0.3, 0.1, ...] (probabilities that sum to 1)'
  }
};

export function canConnect(sourceType: string, targetType: string): boolean {
  const sourceInfo = componentInfo[sourceType];
  return sourceInfo?.canConnectTo.includes(targetType) || false;
}

export function getConnectionColor(sourceType: string, targetType: string): string {
  if (!canConnect(sourceType, targetType)) {
    return '#ef4444'; // Red for invalid connections
  }
  
  // Color coding based on typical flow - use targetType to show the color of the process that happens next
  const flowColors: Record<string, string> = {
    'inputEmbedding': '#3b82f6', // Blue
    'positionalEncoding': '#8b5cf6', // Purple
    'multiHeadAttention': '#10b981', // Green
    'maskedMultiHeadAttention': '#f97316', // Orange
    'feedForward': '#ef4444', // Red
    'addNorm': '#eab308', // Yellow
    'linear': '#6366f1', // Indigo
    'softmax': '#ec4899', // Pink
  };
  
  return flowColors[targetType] || '#6b7280'; // Gray default - use targetType instead of sourceType
}

export function getConnectionLabel(sourceType: string, targetType: string): string {
  const labels: Record<string, Record<string, string>> = {
    'inputEmbedding': {
      'positionalEncoding': 'Add Position Info',
      'multiHeadAttention': 'Process with Attention',
      'linear': 'Transform Dimensions'
    },
    'positionalEncoding': {
      'multiHeadAttention': 'Apply Self-Attention',
      'addNorm': 'Normalize & Add'
    },
    'multiHeadAttention': {
      'addNorm': 'Normalize & Add',
      'feedForward': 'Process Independently',
      'multiHeadAttention': 'Apply Another Attention'
    },
    'maskedMultiHeadAttention': {
      'addNorm': 'Normalize & Add',
      'feedForward': 'Process Independently'
    },
    'feedForward': {
      'addNorm': 'Normalize & Add',
      'linear': 'Transform to Output'
    },
    'addNorm': {
      'multiHeadAttention': 'Apply Attention',
      'feedForward': 'Process Independently',
      'linear': 'Transform to Output',
      'softmax': 'Convert to Probabilities'
    },
    'linear': {
      'softmax': 'Convert to Probabilities',
      'addNorm': 'Normalize & Add'
    }
  };
  
  return labels[sourceType]?.[targetType] || 'Connect';
} 