/** Viewports below this CSS width get the mobile resume experience. */
export const MOBILE_VIEWPORT_MAX_WIDTH = 640;

/** Media query on the same boundary, so resizes and rotations re-evaluate it. */
export const MOBILE_VIEWPORT_QUERY = `(max-width: ${MOBILE_VIEWPORT_MAX_WIDTH - 1}px)`;

/** True for phone-sized viewports: any width strictly below 640 CSS px. */
export function isMobileViewport(width: number): boolean {
  return width < MOBILE_VIEWPORT_MAX_WIDTH;
}
