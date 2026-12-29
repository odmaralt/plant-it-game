// Keeps trees (and their water droplets) clear of the top and bottom bars.
// The gap sizes are set in HomePage.css.
export const treePosition = (top, left) => ({
  top: `clamp(var(--tree-top-gap), ${top}%, calc(100% - var(--tree-bottom-gap)))`,
  left: `clamp(30px, ${left}%, calc(100% - 30px))`,
});
