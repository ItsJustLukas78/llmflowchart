import { NextRequest, NextResponse } from 'next/server';

// Types for the serialized model
interface SerializedModel {
  nodes: Array<{
    id: string;
    type: string;
    parameters: Record<string, any>;
  }>;
  edges: Array<{
    source: string;
    target: string;
  }>;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { model } = body as { model: SerializedModel };

    if (!model || !model.nodes || !model.edges) {
      return NextResponse.json(
        { error: 'Invalid model data provided' },
        { status: 400 }
      );
    }

    // Check if Gemini API key is configured
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Gemini API key not configured. Please set GEMINI_API_KEY environment variable.' },
        { status: 500 }
      );
    }

    // Construct the prompt for the LLM
    const prompt = constructPrompt(model);

    // Call Gemini API
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Gemini API error:', errorData);
      return NextResponse.json(
        { error: 'Failed to generate code from Gemini API' },
        { status: 500 }
      );
    }

    const data = await response.json();
    const generatedCode = data.candidates[0].content.parts[0].text;

    return NextResponse.json({
      code: generatedCode,
      model: model
    });

  } catch (error) {
    console.error('Code generation error:', error);
    return NextResponse.json(
      { error: 'Internal server error during code generation' },
      { status: 500 }
    );
  }
}

function constructPrompt(model: SerializedModel): string {
  return `You are an expert PyTorch developer. Your task is to convert a JSON object describing a Transformer model architecture into a single, complete, and runnable Python script.

The JSON object contains a list of 'nodes' and 'edges'. You must define the torch.nn.Module classes for each unique component, and then assemble them in the main model's __init__ and forward methods according to the connections defined in the 'edges'.

Here is the model architecture:
${JSON.stringify(model, null, 2)}

Requirements:
1. Create a complete, runnable PyTorch script
2. Define a main TransformerModel class that inherits from nn.Module
3. Implement each component as a separate class or use existing PyTorch modules where appropriate
4. Follow the exact connections specified in the edges
5. Use the parameters specified in each node
6. Include proper imports (torch, torch.nn, torch.nn.functional)
7. Add a simple example of how to use the model
8. Include comments explaining key parts of the code
9. Make sure the code is production-ready with proper error handling

The output should be a single Python file that can be run directly. Do not include any explanations outside the code - just the Python code itself.

Generate the complete PyTorch implementation:`;
} 