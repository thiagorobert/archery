import React, { useState } from 'react';
import styled from 'styled-components';

interface BowTypeIconProps {
  iconPath: string;
  alt: string;
  size?: number;
  className?: string;
}

const IconContainer = styled.div<{ $size: number }>`
  width: ${(props) => props.$size}px;
  height: ${(props) => props.$size}px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const IconSvg = styled.img<{ $size: number }>`
  width: ${(props) => props.$size}px;
  height: ${(props) => props.$size}px;
  object-fit: contain;
  transition: opacity 0.2s ease;

  &.loading {
    opacity: 0.5;
  }

  &.error {
    opacity: 0.3;
  }
`;

const FallbackIcon = styled.div<{ $size: number }>`
  width: ${(props) => props.$size}px;
  height: ${(props) => props.$size}px;
  background: #e5e7eb;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  font-size: ${(props) => props.$size * 0.3}px;
  font-weight: 600;
`;

export const BowTypeIcon: React.FC<BowTypeIconProps> = ({
  iconPath,
  alt,
  size = 24,
  className,
}) => {
  const [loadState, setLoadState] = useState<'loading' | 'loaded' | 'error'>(
    'loading'
  );

  const handleLoad = () => {
    setLoadState('loaded');
  };

  const handleError = () => {
    setLoadState('error');
  };

  // Extract first letter for fallback
  const fallbackText = alt.charAt(0).toUpperCase();

  if (loadState === 'error') {
    return (
      <IconContainer $size={size} className={className}>
        <FallbackIcon $size={size} title={alt}>
          {fallbackText}
        </FallbackIcon>
      </IconContainer>
    );
  }

  return (
    <IconContainer $size={size} className={className}>
      <IconSvg
        src={iconPath}
        alt={alt}
        $size={size}
        className={loadState}
        onLoad={handleLoad}
        onError={handleError}
      />
    </IconContainer>
  );
};
