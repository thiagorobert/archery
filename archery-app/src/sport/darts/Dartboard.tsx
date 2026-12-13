import React, { useCallback, useMemo, useRef } from 'react';
import { BOARD, SEGMENT_ORDER, type Bed, aimPoint, bedLabel } from './board';

/** A dart drawn on the board (cm, like scoreDart) */
export interface BoardDart {
  id: string;
  x: number;
  y: number;
  label: string;
}

interface DartboardProps {
  darts: BoardDart[];
  /** Where the player is aiming: drawn as a crosshair */
  aim?: Bed | null;
  /**
   * The darts are the previous visit's (cricket, after play passes): drawn
   * faded until the next dart lands
   */
  dartsDimmed?: boolean;
  /** A tap, in board cm (x right, y down); none when disabled */
  onThrow?: (x: number, y: number) => void;
  disabled?: boolean;
}

const COLOURS = {
  black: '#1f1f1f',
  cream: '#f3e6c4',
  red: '#d62828',
  green: '#1b7a3a',
  surround: '#111111',
  wire: '#9ca3af',
};

const R = BOARD.radius;

function point(r: number, angle: number): string {
  const t = (angle * Math.PI) / 180;
  return `${(r * Math.sin(t)).toFixed(4)} ${(-r * Math.cos(t)).toFixed(4)}`;
}

/** Annular sector between radii r0 < r1, angles clockwise from the top */
function sector(r0: number, r1: number, a0: number, a1: number): string {
  return (
    `M${point(r0, a0)} L${point(r1, a0)} A${r1} ${r1} 0 0 1 ${point(r1, a1)} ` +
    `L${point(r0, a1)} A${r0} ${r0} 0 0 0 ${point(r0, a0)} Z`
  );
}

function numberAt(angle: number): { x: number; y: number } {
  const r = BOARD.doubleOuter + 2.7;
  const t = (angle * Math.PI) / 180;
  return { x: r * Math.sin(t), y: -r * Math.cos(t) };
}

const RINGS: { r0: number; r1: number; scoring: boolean; name: string }[] = [
  { r0: BOARD.outerBull, r1: BOARD.trebleInner, scoring: false, name: 's' },
  { r0: BOARD.trebleInner, r1: BOARD.trebleOuter, scoring: true, name: 't' },
  { r0: BOARD.trebleOuter, r1: BOARD.doubleInner, scoring: false, name: 's' },
  { r0: BOARD.doubleInner, r1: BOARD.doubleOuter, scoring: true, name: 'd' },
];

/** The static board: segments, bulls, wires and numbers (memoised) */
const BoardFace = React.memo(function BoardFace() {
  return (
    <g>
      <circle r={R} fill={COLOURS.surround} />
      {SEGMENT_ORDER.map((segment, i) => {
        const a0 = i * 18 - 9;
        const a1 = i * 18 + 9;
        const dark = i % 2 === 0;
        return (
          <g key={segment}>
            {RINGS.map(({ r0, r1, scoring, name }) => (
              <path
                key={`${name}${r0}`}
                d={sector(r0, r1, a0, a1)}
                fill={
                  scoring
                    ? dark
                      ? COLOURS.red
                      : COLOURS.green
                    : dark
                      ? COLOURS.black
                      : COLOURS.cream
                }
                stroke={COLOURS.wire}
                strokeWidth={0.05}
              />
            ))}
            <text
              x={numberAt(i * 18).x}
              y={numberAt(i * 18).y}
              fill="#f9fafb"
              fontSize={2.6}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="central"
              style={{ userSelect: 'none', pointerEvents: 'none' }}
            >
              {segment}
            </text>
          </g>
        );
      })}
      <circle
        r={BOARD.outerBull}
        fill={COLOURS.green}
        stroke={COLOURS.wire}
        strokeWidth={0.05}
      />
      <circle
        r={BOARD.innerBull}
        fill={COLOURS.red}
        stroke={COLOURS.wire}
        strokeWidth={0.05}
      />
    </g>
  );
});

/**
 * An interactive SVG dartboard. The viewBox is the board in cm (centre 0,0),
 * so a tap converts to board coordinates with the SVG's own transform.
 *
 * It fills whatever box the parent gives it: "meet" scaling draws the board
 * as the largest square that fits, centred (as the archery Target does).
 */
export const Dartboard: React.FC<DartboardProps> = ({
  darts,
  aim,
  onThrow,
  dartsDimmed,
  disabled,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);

  const handleClick = useCallback(
    (event: React.MouseEvent<SVGSVGElement>) => {
      if (disabled || !onThrow || !svgRef.current) return;
      const matrix = svgRef.current.getScreenCTM();
      if (!matrix) return;
      const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(
        matrix.inverse()
      );
      // Only the board's square is a throw (as when the SVG was that square),
      // not the empty space beside or above it
      if (Math.abs(p.x) > R || Math.abs(p.y) > R) return;
      onThrow(p.x, p.y);
    },
    [disabled, onThrow]
  );

  const aimAt = useMemo(() => (aim ? aimPoint(aim) : null), [aim]);

  return (
    <svg
      ref={svgRef}
      data-testid="dartboard"
      data-board-radius-cm={R}
      viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`}
      onClick={handleClick}
      style={{
        touchAction: 'manipulation',
        display: 'block',
        width: '100%',
        height: '100%',
        minWidth: 0,
        minHeight: 0,
      }}
      role="img"
      aria-label="Dartboard"
    >
      {/* The board's square: where a tap is a throw (and the cursor says so),
          not the empty space beside or above it */}
      <g style={{ cursor: disabled ? 'default' : 'crosshair' }}>
        <rect x={-R} y={-R} width={2 * R} height={2 * R} fill="transparent" />
        <BoardFace />
        {aimAt && aim && (
          <g data-testid="aim-marker" aria-label={`Aiming at ${bedLabel(aim)}`}>
            <circle
              cx={aimAt.x}
              cy={aimAt.y}
              r={0.9}
              fill="none"
              stroke="#facc15"
              strokeWidth={0.18}
            />
            <path
              d={`M${aimAt.x - 1.4} ${aimAt.y} H${aimAt.x + 1.4} M${aimAt.x} ${aimAt.y - 1.4} V${aimAt.y + 1.4}`}
              stroke="#facc15"
              strokeWidth={0.12}
            />
          </g>
        )}
        <g
          data-testid="board-darts"
          data-dimmed={dartsDimmed ? 'true' : undefined}
          opacity={dartsDimmed ? 0.45 : undefined}
        >
          {darts.map((dart, i) => {
            const last = i === darts.length - 1;
            return (
              <g
                key={dart.id}
                data-testid="dart-marker"
                data-label={dart.label}
              >
                <circle
                  cx={dart.x}
                  cy={dart.y}
                  r={last ? 0.55 : 0.45}
                  fill={last ? '#3b82f6' : '#60a5fa'}
                  stroke="#ffffff"
                  strokeWidth={0.15}
                />
              </g>
            );
          })}
        </g>
      </g>
    </svg>
  );
};
