import React from 'react';
import { AuthenticatedImage } from '../AuthenticatedImage';

/**
 * A session photo: pictures on this device (blob: URLs) show as they are;
 * pictures from the backend need the session token (AuthenticatedImage).
 */
export const PhotoImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  onLoad?: (event: React.SyntheticEvent<HTMLImageElement>) => void;
  'data-testid'?: string;
}> = ({ src, alt, className, style, onLoad, 'data-testid': testId }) =>
  /^(blob|data):/.test(src) ? (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onLoad={onLoad}
      draggable={false}
      data-testid={testId}
    />
  ) : (
    <AuthenticatedImage
      src={src}
      alt={alt}
      className={className}
      style={style}
      onLoad={onLoad}
      draggable={false}
      data-testid={testId}
    />
  );
