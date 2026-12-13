import React from 'react';
import styled from 'styled-components';
import type { TargetSize, ArrowHit } from '../types/archery';
import { TARGET_SPECIFICATIONS, TARGET_COLORS } from '../constants/targets';
import { targetToPixelCoordinates } from '../utils/scoring';

interface TargetVisualizationProps {
  size: TargetSize;
  arrows: ArrowHit[];
  width?: number;
  height?: number;
  showNumbers?: boolean;
  showArrowScores?: boolean;
  expansionFactor?: number;
  /** Group centre (cm from the X), drawn as a crosshair */
  centroid?: { x: number; y: number } | null;
  'data-testid'?: string;
}

const TargetContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f3f4f6;
  border-radius: 12px;
  padding: 0;
  position: relative;
  overflow: hidden;
  pointer-events: none;

  @media (max-width: 768px) {
    border-radius: 8px;
  }
`;

const TargetSVG = styled.svg`
  user-select: none;
  border: none;
  border-radius: 12px;
  background: #f3f4f6;
  width: 100%;
  height: 100%;
  cursor: default;

  @media (max-width: 768px) {
    border-radius: 8px;
  }
`;

const RingText = styled.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`;

const ArrowMarker = styled.circle<{ $isX: boolean; $isMiss: boolean }>`
  stroke: ${(props) =>
    props.$isMiss ? '#9ca3af' : props.$isX ? '#ff0000' : '#ff6b6b'};
  stroke-width: 2;
  fill: ${(props) =>
    props.$isMiss ? '#6b7280' : props.$isX ? '#ff0000' : '#ff6b6b'};
  opacity: ${(props) => (props.$isMiss ? 0.7 : 0.9)};
`;

const ArrowScore = styled.text<{ $isMiss: boolean }>`
  font-family: Arial, sans-serif;
  font-weight: bold;
  font-size: 10px;
  text-anchor: middle;
  dominant-baseline: central;
  fill: white;
  stroke: ${(props) => (props.$isMiss ? '#374151' : '#000000')};
  stroke-width: 0.5;
  pointer-events: none;
  user-select: none;
`;

const XRingIndicator = styled.circle`
  fill: none;
  stroke: ${TARGET_COLORS.RING_LINE};
  stroke-width: 1;
  stroke-dasharray: 3, 3;
  pointer-events: none;
`;

/**
 * TargetVisualization - Pure display component for showing arrow hits on a target
 * This component is for visualization only (no click interaction)
 * Supports showing missed arrows outside the target face
 */
export const TargetVisualization: React.FC<TargetVisualizationProps> = ({
  size,
  arrows,
  width = 300,
  height = 300,
  showNumbers = true,
  showArrowScores = true,
  expansionFactor = 1.5,
  centroid = null,
  'data-testid': dataTestId,
}) => {
  const targetSpec = TARGET_SPECIFICATIONS[size];

  // Expand the area to show missed arrows
  const expandedWidth = width * expansionFactor;
  const expandedHeight = height * expansionFactor;
  const centerX = expandedWidth / 2;
  const centerY = expandedHeight / 2;

  // Scale the target to fit within the original size in the center
  const scale = width / targetSpec.totalDiameter;

  // Sort rings from largest to smallest for proper SVG rendering
  const sortedRings = [...targetSpec.rings].sort(
    (a, b) => b.outerRadius - a.outerRadius
  );

  return (
    <TargetContainer data-testid={dataTestId}>
      <TargetSVG
        width={expandedWidth}
        height={expandedHeight}
        viewBox={`0 0 ${expandedWidth} ${expandedHeight}`}
      >
        {/* White background circle for the target */}
        <circle
          cx={centerX}
          cy={centerY}
          r={(targetSpec.totalDiameter / 2) * scale}
          fill="#ffffff"
        />

        {/* Render rings from outside to inside */}
        {sortedRings.map((ring) => (
          <g key={ring.ring}>
            <circle
              cx={centerX}
              cy={centerY}
              r={ring.outerRadius * scale}
              fill={ring.color}
              stroke={TARGET_COLORS.RING_LINE}
              strokeWidth={ring.ring % 2 === 1 ? 2 : 1}
            />
          </g>
        ))}

        {/* X-ring indicator */}
        <XRingIndicator
          cx={centerX}
          cy={centerY}
          r={targetSpec.xRingRadius * scale}
        />

        {/* Ring score numbers (only on desktop) */}
        {showNumbers &&
          targetSpec.rings.map((ring) => {
            const radius = ((ring.innerRadius + ring.outerRadius) / 2) * scale;
            const textColor =
              ring.color === TARGET_COLORS.WHITE ? '#000000' : '#ffffff';
            const fontSize = 14;

            return (
              <g key={`text-${ring.ring}`}>
                {/* Place numbers at cardinal directions */}
                <RingText
                  x={centerX}
                  y={centerY - radius}
                  fontSize={fontSize}
                  fill={textColor}
                >
                  {ring.score}
                </RingText>
                <RingText
                  x={centerX}
                  y={centerY + radius}
                  fontSize={fontSize}
                  fill={textColor}
                >
                  {ring.score}
                </RingText>
                <RingText
                  x={centerX - radius}
                  y={centerY}
                  fontSize={fontSize}
                  fill={textColor}
                >
                  {ring.score}
                </RingText>
                <RingText
                  x={centerX + radius}
                  y={centerY}
                  fontSize={fontSize}
                  fill={textColor}
                >
                  {ring.score}
                </RingText>
              </g>
            );
          })}

        {/* X mark in center */}
        <RingText
          x={centerX}
          y={centerY}
          fontSize={12}
          fill="#000000"
          fontWeight="bold"
        >
          X
        </RingText>

        {/* Render arrows */}
        {arrows.map((arrow) => {
          // Convert arrow coordinates to the expanded coordinate system
          const pixelCoords = targetToPixelCoordinates(
            arrow.x,
            arrow.y,
            width,
            height,
            size
          );

          // Offset the coordinates to center them in the expanded SVG
          const adjustedX = pixelCoords.x + (expandedWidth - width) / 2;
          const adjustedY = pixelCoords.y + (expandedHeight - height) / 2;

          return (
            <g key={arrow.id} data-arrow="true">
              <ArrowMarker
                cx={adjustedX}
                cy={adjustedY}
                r={6}
                $isX={arrow.isX}
                $isMiss={arrow.isMiss}
                data-arrow="true"
              />
              {showArrowScores && (
                <ArrowScore x={adjustedX} y={adjustedY} $isMiss={arrow.isMiss}>
                  {arrow.isMiss ? 'M' : arrow.isX ? 'X' : arrow.score}
                </ArrowScore>
              )}
            </g>
          );
        })}

        {/* Group centre crosshair */}
        {centroid &&
          (() => {
            const p = targetToPixelCoordinates(
              centroid.x,
              centroid.y,
              width,
              height,
              size
            );
            const cx = p.x + (expandedWidth - width) / 2;
            const cy = p.y + (expandedHeight - height) / 2;
            return (
              // Thin and translucent, so the arrows and their scores stay
              // readable under it; never takes taps or hovers
              <g
                data-testid="group-centre-marker"
                pointerEvents="none"
                opacity={0.75}
              >
                <line
                  x1={cx - 12}
                  y1={cy}
                  x2={cx + 12}
                  y2={cy}
                  stroke="#111827"
                  strokeWidth={2}
                />
                <line
                  x1={cx}
                  y1={cy - 12}
                  x2={cx}
                  y2={cy + 12}
                  stroke="#111827"
                  strokeWidth={2}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={5}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={2}
                />
              </g>
            );
          })()}
      </TargetSVG>
    </TargetContainer>
  );
};
