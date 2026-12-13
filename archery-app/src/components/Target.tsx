import React, { useLayoutEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import type { TargetSize, ArrowHit } from '../types/archery';
import { TARGET_SPECIFICATIONS, TARGET_COLORS } from '../constants/targets';
import { targetToPixelCoordinates } from '../utils/scoring';
import {
  computeTargetFrame,
  pxPerUserUnit,
  SCREEN_PX,
} from '../utils/targetFrame';

interface TargetProps {
  size: TargetSize;
  arrows: ArrowHit[];
  onTargetClick: (x: number, y: number) => void;
  width?: number;
  height?: number;
  showNumbers?: boolean;
  expansionFactor?: number;
  'data-testid'?: string;
}

// Fills whatever box the parent gives it (no intrinsic size), so the layout
// decides how much room the target gets.
const TargetContainer = styled.div`
  background: #f8f9fa;
  padding: 0;
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
`;

const TargetSVG = styled.svg`
  display: block;
  cursor: crosshair;
  user-select: none;
  border: none;
  background: #f8f9fa;
  width: 100%;
  height: 100%;
`;

const RingText = styled.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
  user-select: none;
`;

// Sizes (r, font-size, stroke-width) are set as attributes in user units
// scaled from SCREEN_PX, not here: CSS would override the attributes.
const ArrowMarker = styled.circle<{ $isX: boolean }>`
  stroke: ${(props) => (props.$isX ? '#ff0000' : '#ff6b6b')};
  fill: ${(props) => (props.$isX ? '#ff0000' : '#ff6b6b')};
  opacity: 0.9;
`;

const ArrowScore = styled.text`
  font-family: Arial, sans-serif;
  font-weight: bold;
  text-anchor: middle;
  dominant-baseline: central;
  fill: white;
  stroke: #000000;
  pointer-events: none;
  user-select: none;
`;

const XRingIndicator = styled.circle`
  fill: none;
  stroke: ${TARGET_COLORS.RING_LINE};
  pointer-events: none;
`;

export const Target: React.FC<TargetProps> = ({
  size,
  arrows,
  onTargetClick,
  width = 300,
  height = 300,
  showNumbers = true,
  expansionFactor = 1.5,
  'data-testid': dataTestId,
}) => {
  const targetSpec = TARGET_SPECIFICATIONS[size];

  // Expand the clickable area to allow miss clicks
  const expandedWidth = width * expansionFactor;
  const expandedHeight = height * expansionFactor;
  const centerX = expandedWidth / 2;
  const centerY = expandedHeight / 2;

  // Scale the target to fit within the original size in the center
  const scale = width / targetSpec.totalDiameter;

  // Arrow centres in user space (the expanded square).
  const arrowPoints = arrows.map((arrow) => {
    const pixelCoords = targetToPixelCoordinates(
      arrow.x,
      arrow.y,
      width,
      height,
      size
    );
    return {
      arrow,
      x: pixelCoords.x + (expandedWidth - width) / 2,
      y: pixelCoords.y + (expandedHeight - height) / 2,
    };
  });

  // User-space coordinates are unchanged: only the framed region changes. It
  // grows past the face margin when needed so arrows already shot stay drawn.
  const frame = computeTargetFrame({
    width,
    height,
    expansionFactor,
    arrows: arrowPoints,
    arrowMargin: width * 0.03,
  });
  const viewBox = [frame.x, frame.y, frame.width, frame.height].join(' ');

  // Measure the box the SVG is drawn into so markers and labels can be sized
  // in screen pixels rather than shrinking with the face.
  const svgRef = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState<{ width: number; height: number } | null>(
    null
  );
  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const measure = () => {
      const rect = svg.getBoundingClientRect();
      setBox((prev) =>
        prev && prev.width === rect.width && prev.height === rect.height
          ? prev
          : { width: rect.width, height: rect.height }
      );
    };
    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);
  // User units per screen pixel (1 until measured, as on the old 1:1 layout).
  const unit = 1 / (pxPerUserUnit(box, frame) ?? 1);

  const handleClick = (event: React.MouseEvent<SVGSVGElement>) => {
    // Use the same transform as the rendered rings and markers, including
    // any letterboxing introduced by the SVG viewBox.
    const svg = event.currentTarget;
    const transform = svg.getScreenCTM();
    if (!transform) return;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const { x, y } = point.matrixTransform(transform.inverse());
    if (
      !Number.isFinite(x) ||
      !Number.isFinite(y) ||
      x < 0 ||
      y < 0 ||
      x > expandedWidth ||
      y > expandedHeight
    )
      return;

    onTargetClick(x, y);
  };

  // Sort rings from largest to smallest for proper SVG rendering
  const sortedRings = [...targetSpec.rings].sort(
    (a, b) => b.outerRadius - a.outerRadius
  );

  return (
    <TargetContainer data-testid={dataTestId}>
      <TargetSVG ref={svgRef} viewBox={viewBox} onClick={handleClick}>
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
              strokeWidth={(ring.ring % 2 === 1 ? 2 : 1) * unit}
            />
          </g>
        ))}

        {/* X-ring indicator */}
        <XRingIndicator
          cx={centerX}
          cy={centerY}
          r={targetSpec.xRingRadius * scale}
          strokeWidth={unit}
          strokeDasharray={`${3 * unit}, ${3 * unit}`}
        />

        {/* Ring score numbers (only on desktop) */}
        {showNumbers &&
          targetSpec.rings.map((ring) => {
            const radius = ((ring.innerRadius + ring.outerRadius) / 2) * scale;
            const textColor =
              ring.color === TARGET_COLORS.WHITE ? '#000000' : '#ffffff';
            // 14px on screen, but never wider than the ring band.
            const fontSize = Math.min(
              SCREEN_PX.ringNumberFont * unit,
              (ring.outerRadius - ring.innerRadius) * scale * 0.9
            );

            return (
              <g key={`text-${ring.ring}`}>
                {/* Place numbers at cardinal directions */}
                <RingText
                  x={centerX}
                  y={centerY - radius}
                  fontSize={fontSize}
                  fill={textColor}
                  data-ring-number="true"
                >
                  {ring.score}
                </RingText>
                <RingText
                  x={centerX}
                  y={centerY + radius}
                  fontSize={fontSize}
                  fill={textColor}
                  data-ring-number="true"
                >
                  {ring.score}
                </RingText>
                <RingText
                  x={centerX - radius}
                  y={centerY}
                  fontSize={fontSize}
                  fill={textColor}
                  data-ring-number="true"
                >
                  {ring.score}
                </RingText>
                <RingText
                  x={centerX + radius}
                  y={centerY}
                  fontSize={fontSize}
                  fill={textColor}
                  data-ring-number="true"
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
          fontSize={SCREEN_PX.centerXFont * unit}
          fill="#000000"
          fontWeight="bold"
        >
          X
        </RingText>

        {/* Render arrows */}
        {arrowPoints.map(({ arrow, x, y }) => (
          <g key={arrow.id} data-arrow="true">
            <ArrowMarker
              cx={x}
              cy={y}
              r={SCREEN_PX.markerRadius * unit}
              strokeWidth={SCREEN_PX.markerStroke * unit}
              $isX={arrow.isX}
              data-arrow="true"
            />
            <ArrowScore
              x={x}
              y={y}
              fontSize={SCREEN_PX.scoreFont * unit}
              strokeWidth={SCREEN_PX.scoreStroke * unit}
            >
              {arrow.isX ? 'X' : arrow.score}
            </ArrowScore>
          </g>
        ))}
      </TargetSVG>
    </TargetContainer>
  );
};
