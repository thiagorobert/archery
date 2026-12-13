import React from 'react';
import styled from 'styled-components';
import type { TargetSize } from '../types/archery';

interface TargetSizeIconProps {
  size: TargetSize;
  iconSize?: number;
  className?: string;
}

const IconContainer = styled.div<{ $iconSize: number }>`
  width: ${(props) => props.$iconSize}px;
  height: ${(props) => props.$iconSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const TargetCircle = styled.div<{ $iconSize: number; $targetSize: TargetSize }>`
  width: ${(props) => {
    // Scale the circle based on actual target diameter relative to 122cm
    const scales = { '40cm': 0.5, '80cm': 0.75, '122cm': 1.0 };
    return props.$iconSize * scales[props.$targetSize];
  }}px;
  height: ${(props) => {
    const scales = { '40cm': 0.5, '80cm': 0.75, '122cm': 1.0 };
    return props.$iconSize * scales[props.$targetSize];
  }}px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    #ffd700 0%,
    #ffd700 20%,
    #cc0000 20%,
    #cc0000 40%,
    #0066cc 40%,
    #0066cc 60%,
    #000000 60%,
    #000000 80%,
    #ffffff 80%,
    #ffffff 100%
  );
  border: 1px solid #000000;
  position: relative;
  transition: all 0.2s ease;
`;

export const TargetSizeIcon: React.FC<TargetSizeIconProps> = ({
  size,
  iconSize = 24,
  className,
}) => {
  return (
    <IconContainer $iconSize={iconSize} className={className}>
      <TargetCircle $iconSize={iconSize} $targetSize={size}></TargetCircle>
    </IconContainer>
  );
};
