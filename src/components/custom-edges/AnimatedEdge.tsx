"use client"
import React, { memo } from 'react';
import { BaseEdge, EdgeLabelRenderer, getBezierPath, EdgeProps } from 'reactflow';
import { getConnectionColor, getConnectionLabel, canConnect } from '../../lib/componentInfo';

function AnimatedEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
}: EdgeProps) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const sourceType = data?.sourceType || '';
  const targetType = data?.targetType || '';
  const isValidConnection = canConnect(sourceType, targetType);
  const connectionColor = getConnectionColor(sourceType, targetType);
  const connectionLabel = getConnectionLabel(sourceType, targetType);

  return (
    <>
      <BaseEdge 
        path={edgePath} 
        markerEnd={markerEnd} 
        style={{
          ...style,
          stroke: connectionColor,
          strokeWidth: isValidConnection ? 3 : 2,
          strokeDasharray: isValidConnection ? '5,5' : '5,5',
          animation: isValidConnection ? 'flowDirection 2s linear infinite' : 'none',
        }}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            fontSize: 12,
            fontWeight: 500,
            pointerEvents: 'all',
          }}
          className="nodrag nopan"
        >
          <div
            style={{
              background: isValidConnection ? connectionColor : '#ef4444',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              border: '1px solid rgba(0,0,0,0.2)',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              whiteSpace: 'nowrap',
              opacity: isValidConnection ? 1 : 0.7,
            }}
          >
            {connectionLabel}
          </div>
        </div>
      </EdgeLabelRenderer>
      
      <style jsx>{`
        @keyframes flowDirection {
          0% {
            stroke-dashoffset: 10;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </>
  );
}

export default memo(AnimatedEdge); 