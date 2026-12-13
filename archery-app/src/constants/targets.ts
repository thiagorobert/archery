// Official World Archery target specifications
import type { TargetDimensions, TargetSize } from '../types/archery';

// Official target colors
export const TARGET_COLORS = {
  GOLD: '#FFD700',
  RED: '#CC0000',
  BLUE: '#0066CC',
  BLACK: '#000000',
  WHITE: '#FFFFFF',
  RING_LINE: '#000000',
} as const;

// Target specifications based on World Archery standards
export const TARGET_SPECIFICATIONS: Record<TargetSize, TargetDimensions> = {
  '40cm': {
    size: '40cm',
    totalDiameter: 40,
    xRingRadius: 1.0, // 2cm diameter = 1cm radius
    rings: [
      // From outside to inside
      {
        ring: 1,
        innerRadius: 18,
        outerRadius: 20,
        color: TARGET_COLORS.WHITE,
        score: 1,
      },
      {
        ring: 2,
        innerRadius: 16,
        outerRadius: 18,
        color: TARGET_COLORS.WHITE,
        score: 2,
      },
      {
        ring: 3,
        innerRadius: 14,
        outerRadius: 16,
        color: TARGET_COLORS.BLACK,
        score: 3,
      },
      {
        ring: 4,
        innerRadius: 12,
        outerRadius: 14,
        color: TARGET_COLORS.BLACK,
        score: 4,
      },
      {
        ring: 5,
        innerRadius: 10,
        outerRadius: 12,
        color: TARGET_COLORS.BLUE,
        score: 5,
      },
      {
        ring: 6,
        innerRadius: 8,
        outerRadius: 10,
        color: TARGET_COLORS.BLUE,
        score: 6,
      },
      {
        ring: 7,
        innerRadius: 6,
        outerRadius: 8,
        color: TARGET_COLORS.RED,
        score: 7,
      },
      {
        ring: 8,
        innerRadius: 4,
        outerRadius: 6,
        color: TARGET_COLORS.RED,
        score: 8,
      },
      {
        ring: 9,
        innerRadius: 2,
        outerRadius: 4,
        color: TARGET_COLORS.GOLD,
        score: 9,
      },
      {
        ring: 10,
        innerRadius: 0,
        outerRadius: 2,
        color: TARGET_COLORS.GOLD,
        score: 10,
      },
    ],
  },
  '80cm': {
    size: '80cm',
    totalDiameter: 80,
    xRingRadius: 2.0, // 4cm diameter = 2cm radius
    rings: [
      {
        ring: 1,
        innerRadius: 36,
        outerRadius: 40,
        color: TARGET_COLORS.WHITE,
        score: 1,
      },
      {
        ring: 2,
        innerRadius: 32,
        outerRadius: 36,
        color: TARGET_COLORS.WHITE,
        score: 2,
      },
      {
        ring: 3,
        innerRadius: 28,
        outerRadius: 32,
        color: TARGET_COLORS.BLACK,
        score: 3,
      },
      {
        ring: 4,
        innerRadius: 24,
        outerRadius: 28,
        color: TARGET_COLORS.BLACK,
        score: 4,
      },
      {
        ring: 5,
        innerRadius: 20,
        outerRadius: 24,
        color: TARGET_COLORS.BLUE,
        score: 5,
      },
      {
        ring: 6,
        innerRadius: 16,
        outerRadius: 20,
        color: TARGET_COLORS.BLUE,
        score: 6,
      },
      {
        ring: 7,
        innerRadius: 12,
        outerRadius: 16,
        color: TARGET_COLORS.RED,
        score: 7,
      },
      {
        ring: 8,
        innerRadius: 8,
        outerRadius: 12,
        color: TARGET_COLORS.RED,
        score: 8,
      },
      {
        ring: 9,
        innerRadius: 4,
        outerRadius: 8,
        color: TARGET_COLORS.GOLD,
        score: 9,
      },
      {
        ring: 10,
        innerRadius: 0,
        outerRadius: 4,
        color: TARGET_COLORS.GOLD,
        score: 10,
      },
    ],
  },
  '122cm': {
    size: '122cm',
    totalDiameter: 122,
    xRingRadius: 3.05, // 6.1cm diameter = 3.05cm radius
    rings: [
      {
        ring: 1,
        innerRadius: 54.9,
        outerRadius: 61.0,
        color: TARGET_COLORS.WHITE,
        score: 1,
      },
      {
        ring: 2,
        innerRadius: 48.8,
        outerRadius: 54.9,
        color: TARGET_COLORS.WHITE,
        score: 2,
      },
      {
        ring: 3,
        innerRadius: 42.7,
        outerRadius: 48.8,
        color: TARGET_COLORS.BLACK,
        score: 3,
      },
      {
        ring: 4,
        innerRadius: 36.6,
        outerRadius: 42.7,
        color: TARGET_COLORS.BLACK,
        score: 4,
      },
      {
        ring: 5,
        innerRadius: 30.5,
        outerRadius: 36.6,
        color: TARGET_COLORS.BLUE,
        score: 5,
      },
      {
        ring: 6,
        innerRadius: 24.4,
        outerRadius: 30.5,
        color: TARGET_COLORS.BLUE,
        score: 6,
      },
      {
        ring: 7,
        innerRadius: 18.3,
        outerRadius: 24.4,
        color: TARGET_COLORS.RED,
        score: 7,
      },
      {
        ring: 8,
        innerRadius: 12.2,
        outerRadius: 18.3,
        color: TARGET_COLORS.RED,
        score: 8,
      },
      {
        ring: 9,
        innerRadius: 6.1,
        outerRadius: 12.2,
        color: TARGET_COLORS.GOLD,
        score: 9,
      },
      {
        ring: 10,
        innerRadius: 0,
        outerRadius: 6.1,
        color: TARGET_COLORS.GOLD,
        score: 10,
      },
    ],
  },
};

// End configurations

// Default session settings - Updated for Phase 1 UX streamlining
export const DEFAULT_SESSION_SETTINGS = {
  targetSize: '122cm' as TargetSize,
  endType: 'outdoor' as const,
  maxEnds: 10,
};
