"use client"
import React from 'react';
import { componentInfo, ComponentInfo } from '../lib/componentInfo';

interface HelpTooltipProps {
  componentType: string;
  children: React.ReactNode;
  onHover?: (info: ComponentInfo | null) => void;
}

export default function HelpTooltip({ componentType, children, onHover }: HelpTooltipProps) {
  const info = componentInfo[componentType];

  if (!info) return <>{children}</>;

  const handleMouseEnter = () => {
    if (onHover) {
      onHover(info);
    }
  };

  const handleMouseLeave = () => {
    if (onHover) {
      onHover(null);
    }
  };

  return (
    <div 
      className="relative inline-block w-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
    >
      {children}
    </div>
  );
} 