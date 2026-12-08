import { useCallback } from "react";

/**
 * Pointer handler for `.spotlight` elements: writes the pointer position into
 * CSS variables directly, so moving the mouse never re-renders React.
 */
export function useSpotlight() {
  return useCallback((event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }, []);
}
