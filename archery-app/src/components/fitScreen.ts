/**
 * Layout shared by the screens that fit a target to the screen (the archery
 * practice screen and the darts game screen).
 *
 * The screen fills exactly one viewport. Its header and action bar take
 * their natural height, and the target area gets whatever is left. The
 * target's SVG fills that area, and "meet" viewBox scaling draws it as the
 * largest square that fits, centred. On short landscape screens (phones) the
 * header and action bar move to a side column so the target keeps the full
 * height.
 */
import { css } from 'styled-components';

/** Phones turned sideways: header and action bar move to a side column */
export const SHORT_LANDSCAPE =
  '(orientation: landscape) and (max-height: 500px)';

// Exactly one viewport (dvh, so mobile browser chrome is accounted for).
// When the content doesn't leave the target its minimum size (browser zoom,
// large accessibility fonts, very small screens) the screen scrolls instead
// of clipping the action bar. The scrolling happens inside this box, never on
// the document, so 100vw never includes a document scrollbar. (100% would not
// do: #root shrink-wraps in the flex body, see index.css.)
export const viewportScreen = css`
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
`;

// Side-column layout on short landscape screens. The screen's children take
// grid-area target, header and controls.
export const sideColumnOnShortLandscape = css`
  @media ${SHORT_LANDSCAPE} {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(min(240px, 50%), 42%);
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'target header'
      'target .'
      'target controls';
  }
`;

// The target area: the space between the header and the action bar. It never
// shrinks below a usable floor; past that the screen scrolls (see
// viewportScreen). Its side-column height assumes the screen has 12px
// vertical padding (with less, the area is that much shorter; archery sets
// its own height from its padding and the local data note).
export const targetAreaWithSideColumnOn = (query: string) => css`
  grid-area: target;
  flex: 1 1 0;
  min-height: min(240px, 40dvh);
  min-width: 0;
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  overflow: hidden;

  /* Side-column layout: if the column outgrows the screen and it scrolls,
     the target stays one screen tall and in view. */
  @media ${query} {
    align-self: start;
    position: sticky;
    top: 0;
    height: calc(100dvh - 24px);
  }
`;
export const targetArea = targetAreaWithSideColumnOn(SHORT_LANDSCAPE);
