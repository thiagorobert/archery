/**
 * Shared styles of the darts screens.
 */
import styled, { createGlobalStyle } from 'styled-components';

export const GREEN = '#14532d';

// index.css makes body a flex row (the Vite template), so #root is only as
// wide as its content and the darts screens sat at the left edge of wide
// windows. Full width, the pages below centre their cards and the document
// still scrolls as usual. (Archery's screens are left as they are.)
export const FullWidthRoot = createGlobalStyle`
  #root {
    width: 100%;
  }
`;

export const Page = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 10px 8px 80px;
  min-height: 100vh;
  background: #f8f9fa;
`;

export const Card = styled.div`
  width: 100%;
  max-width: 820px;
  padding: 10px 14px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
`;

export const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 20px;
  color: ${GREEN};
`;

export const Subtitle = styled.div`
  font-size: 13px;
  color: #6b7280;
`;

export const Button = styled.button<{ $variant?: 'primary' | 'danger' }>`
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${(p) =>
      p.$variant === 'primary'
        ? GREEN
        : p.$variant === 'danger'
          ? '#dc2626'
          : '#d1d5db'};
  background: ${(p) =>
    p.$variant === 'primary'
      ? GREEN
      : p.$variant === 'danger'
        ? '#ef4444'
        : '#ffffff'};
  color: ${(p) => (p.$variant ? '#ffffff' : '#1f2937')};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const Slot = styled.span<{ $empty?: boolean }>`
  min-width: 44px;
  text-align: center;
  padding: 4px 6px;
  border-radius: 6px;
  font-weight: 600;
  background: ${(p) => (p.$empty ? '#f3f4f6' : '#dcfce7')};
  color: ${(p) => (p.$empty ? '#9ca3af' : GREEN)};
`;
