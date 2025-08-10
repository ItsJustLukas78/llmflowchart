import TransformerNode from './TransformerNode';

export const nodeTypes = {
  inputEmbedding: TransformerNode,
  positionalEncoding: TransformerNode,
  multiHeadAttention: TransformerNode,
  maskedMultiHeadAttention: TransformerNode,
  feedForward: TransformerNode,
  addNorm: TransformerNode,
  linear: TransformerNode,
  softmax: TransformerNode,
};

export { TransformerNode }; 