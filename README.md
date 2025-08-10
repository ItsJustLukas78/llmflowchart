# Visual AI Model Builder

A web-based, visual development environment for designing deep learning models (specifically Transformer architecture) using an intuitive flowchart interface, with instant PyTorch code generation powered by Google's Gemini AI.

## 🚀 Features

### Core Functionality
- **Visual Model Design**: Drag-and-drop interface for building Transformer architectures
- **Real-time Code Generation**: Instantly generate production-ready PyTorch code from your visual designs
- **Component Library**: Comprehensive set of Transformer components with detailed explanations
- **Connection Validation**: Smart validation ensures only valid connections between components
- **Sample Models**: Pre-built examples to learn from and get started quickly

### Beginner-Friendly Features
- **Detailed Explanations**: Hover over components to see what they do and how to use them
- **Visual Guidance**: Color-coded connections and animated flow indicators
- **Parameter Help**: Built-in tips and explanations for each parameter
- **Sample Models**: Start with pre-built architectures and modify them

### Advanced Features
- **Custom Parameters**: Fine-tune every aspect of your model architecture
- **Multi-selection**: Select and modify multiple components at once
- **Export Options**: Copy code to clipboard or download as Python files
- **Professional Code**: Generated code includes proper imports, error handling, and documentation

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React, TypeScript
- **UI Framework**: Tailwind CSS, shadcn/ui
- **Flowchart Library**: React Flow
- **Code Editor**: Monaco Editor (VS Code engine)
- **AI Integration**: Google Gemini API
- **Styling**: Custom dark theme with smooth animations

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd GFRWebsite
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```bash
   # Gemini API Configuration
   # Get your API key from: https://makersuite.google.com/app/apikey
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔑 Getting Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated key
5. Add it to your `.env.local` file

## 🎯 How to Use

### Building Your First Model

1. **Start with a Sample**: Click "Load Sample" and choose a beginner-friendly model
2. **Explore Components**: Hover over components in the left sidebar to learn about them
3. **Add Components**: Drag components from the sidebar to the canvas
4. **Connect Components**: Drag from one component's handle to another's handle
5. **Configure Parameters**: Click on components to edit their parameters
6. **Generate Code**: Click "Generate Code" to create PyTorch implementation

### Component Types

#### Input Processing
- **Input Embedding**: Converts tokens to vectors
- **Positional Encoding**: Adds position information to embeddings

#### Core Transformer
- **Multi-Head Attention**: Processes relationships between words
- **Masked Multi-Head Attention**: Attention with masking for language models
- **Feed Forward**: Processes each position independently
- **Add & Norm**: Residual connections and normalization

#### Output Processing
- **Linear**: Transforms dimensions (often to vocabulary size)
- **Softmax**: Converts logits to probabilities

### Tips for Beginners

1. **Start Simple**: Begin with the "Basic Encoder" sample model
2. **Follow the Flow**: Components are typically used in order from top to bottom
3. **Check Connections**: Hover over components to see what they can connect to
4. **Use Parameters**: Start with default values and adjust as needed
5. **Validate Your Model**: Make sure all components are properly connected

## 🔧 Development

### Project Structure
```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── generate-code/ # Code generation endpoint
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/            # React components
│   ├── custom-nodes/      # React Flow node components
│   ├── custom-edges/      # React Flow edge components
│   └── ...               # Other UI components
├── contexts/              # React contexts
├── lib/                   # Utility functions and data
└── styles/               # Global styles
```

### Key Components

- **ComponentPalette**: Left sidebar with draggable components
- **PropertiesPanel**: Dynamic panel showing component info and parameters
- **CodeDisplay**: Modal with Monaco editor for generated code
- **AnimatedEdge**: Custom edges with directional flow animation

### Adding New Components

1. Add component info to `src/lib/componentInfo.ts`
2. Create custom node component in `src/components/custom-nodes/`
3. Update node types in `src/components/custom-nodes/index.ts`
4. Add to component palette in `src/components/ComponentPalette.tsx`

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your `GEMINI_API_KEY` to Vercel environment variables
4. Deploy!

### Other Platforms
The app can be deployed to any platform that supports Next.js. Make sure to:
- Set the `GEMINI_API_KEY` environment variable
- Build the project with `npm run build`
- Start with `npm start`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎉 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Flowchart functionality powered by [React Flow](https://reactflow.dev/)
- Code generation powered by [Google Gemini](https://ai.google.dev/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Code editor powered by [Monaco Editor](https://microsoft.github.io/monaco-editor/)

---

**Happy Model Building! 🚀**
