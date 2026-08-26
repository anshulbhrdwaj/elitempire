// Mutable bridge between the Hero DOM (GSAP scroll scrub + drag surface) and the
// R3F render loop inside HeroGlobe.
//
// Deliberately a module singleton rather than props/context: these values change
// every frame, and routing them through React would re-render the Canvas tree
// 60x/sec. HeroGlobe reads them inside useFrame and never re-renders.

export const globeState = {
  /** Scroll-through progress, 0 (at rest) -> 1 (fully zoomed in). Written by GSAP. */
  zoom: 0,

  /** True while the user is dragging the globe. Suspends auto-rotation. */
  dragging: false,

  /** Pointer deltas in px, accumulated by the drag surface, consumed by useFrame. */
  dragDX: 0,
  dragDY: 0,

  /** Residual spin after release, in radians/frame. Damped in useFrame. */
  velX: 0,
  velY: 0,

  /**
   * Pointer position over the hero, normalised to -1..1 with the origin at the
   * viewport centre. Written from a passive pointermove/touchmove listener,
   * read by the starfield for parallax. Untouched by the scroll scrub.
   */
  ptrX: 0,
  ptrY: 0,
};

// TEMP DEBUG — remove
if (typeof window !== "undefined") (window as any).__gs = globeState;

export function resetGlobeState() {
  globeState.zoom = 0;
  globeState.dragging = false;
  globeState.dragDX = 0;
  globeState.dragDY = 0;
  globeState.velX = 0;
  globeState.velY = 0;
  globeState.ptrX = 0;
  globeState.ptrY = 0;
}
