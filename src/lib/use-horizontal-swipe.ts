import { useRef, type TouchEvent } from "react";

export function useHorizontalSwipe(onSwipe: (direction: -1 | 1) => void) {
  const start = useRef<{ id: number; x: number; y: number } | null>(null);

  return {
    onTouchStart(event: TouchEvent) {
      const point = event.touches.length === 1 ? event.touches[0] : null;
      start.current = point ? { id: point.identifier, x: point.clientX, y: point.clientY } : null;
    },
    onTouchEnd(event: TouchEvent) {
      const origin = start.current;
      start.current = null;
      if (!origin || event.touches.length) return;

      const point = Array.from(event.changedTouches).find(({ identifier }) => identifier === origin.id);
      if (!point) return;

      const deltaX = origin.x - point.clientX;
      const deltaY = origin.y - point.clientY;
      if (Math.abs(deltaX) >= 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
        onSwipe(deltaX > 0 ? 1 : -1);
      }
    },
    onTouchCancel() {
      start.current = null;
    },
  };
}
