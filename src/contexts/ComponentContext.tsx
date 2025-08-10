"use client"
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ComponentInfo } from '../lib/componentInfo';

interface ComponentContextType {
  hoveredComponent: ComponentInfo | null;
  setHoveredComponent: (info: ComponentInfo | null) => void;
}

const ComponentContext = createContext<ComponentContextType | undefined>(undefined);

export function ComponentProvider({ children }: { children: ReactNode }) {
  const [hoveredComponent, setHoveredComponent] = useState<ComponentInfo | null>(null);

  return (
    <ComponentContext.Provider value={{ hoveredComponent, setHoveredComponent }}>
      {children}
    </ComponentContext.Provider>
  );
}

export function useComponentContext() {
  const context = useContext(ComponentContext);
  if (context === undefined) {
    throw new Error('useComponentContext must be used within a ComponentProvider');
  }
  return context;
} 