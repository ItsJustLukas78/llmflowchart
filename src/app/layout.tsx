"use client"
import '../../styles/tailwind.css';
import React from 'react';
import 'reactflow/dist/style.css';
import ComponentPalette from '../components/ComponentPalette';
import { ComponentProvider, useComponentContext } from '../contexts/ComponentContext';

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { setHoveredComponent } = useComponentContext();

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleComponentHover = (info: any) => {
    setHoveredComponent(info);
  };

  return (
    <div className="flex h-screen">
      <aside className="w-64 bg-neutral-900 text-neutral-100 p-4 border-r border-border overflow-y-auto flex-shrink-0">
        <h1 className="text-2xl font-bold mb-6">Visual AI Model Builder</h1>
        <ComponentPalette onDragStart={onDragStart} onComponentHover={handleComponentHover} />
      </aside>
      <main className="flex-1 overflow-hidden">
        {children}
      </main>
    </div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <ComponentProvider>
          <LayoutContent>{children}</LayoutContent>
        </ComponentProvider>
      </body>
    </html>
  );
} 