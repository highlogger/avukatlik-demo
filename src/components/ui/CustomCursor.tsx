"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const cursorPosRef = useRef({ x: 0, y: 0 });
  const dotPosRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);
  const isVisibleRef = useRef(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    // Initialize positions to center of screen to prevent (0,0) jump
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    mouseRef.current = { x: cx, y: cy };
    cursorPosRef.current = { x: cx, y: cy };
    dotPosRef.current = { x: cx, y: cy };

    const updateVisibility = (el: HTMLElement) => {
      isVisibleRef.current = true;
      cursor.style.opacity = "1";
      dot.style.opacity = "1";
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      if (!isVisibleRef.current) {
        // Snap to position on first move — no lerp from (0,0)
        cursorPosRef.current = { x: e.clientX, y: e.clientY };
        dotPosRef.current = { x: e.clientX, y: e.clientY };
        updateVisibility(e.target as HTMLElement);
      }
    };

    const onMouseLeave = () => {
      isVisibleRef.current = false;
      cursor.style.opacity = "0";
      dot.style.opacity = "0";
    };

    const onMouseEnter = () => {
      isVisibleRef.current = true;
      cursor.style.opacity = "1";
      dot.style.opacity = "1";
    };

    const onElementHover = (e: Event) => {
      const target = e.target as HTMLElement;
      const interactive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[data-cursor-hover]");

      const wasHovering = isHoveringRef.current;
      isHoveringRef.current = !!interactive;

      // Update visual immediately via class toggle to avoid delay
      if (wasHovering !== isHoveringRef.current) {
        const ring = cursor.firstElementChild as HTMLElement;
        const dotEl = dot.firstElementChild as HTMLElement;
        if (ring && dotEl) {
          if (isHoveringRef.current) {
            ring.className =
              "w-8 h-8 rounded-full border transition-all duration-300 border-gold-400/60 scale-150 bg-gold-400/5";
            dotEl.className =
              "w-1.5 h-1.5 rounded-full transition-colors duration-300 bg-gold-400";
          } else {
            ring.className =
              "w-8 h-8 rounded-full border transition-all duration-300 border-stone-400/30 scale-100 bg-transparent";
            dotEl.className =
              "w-1.5 h-1.5 rounded-full transition-colors duration-300 bg-stone-300";
          }
        }
      }
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseover", onElementHover);

    // Single continuous animation loop — reads from refs, no state dependencies
    const animate = () => {
      const ease = isHoveringRef.current ? 0.18 : 0.09;
      const dotEase = 0.28;

      cursorPosRef.current.x +=
        (mouseRef.current.x - cursorPosRef.current.x) * ease;
      cursorPosRef.current.y +=
        (mouseRef.current.y - cursorPosRef.current.y) * ease;
      dotPosRef.current.x +=
        (mouseRef.current.x - dotPosRef.current.x) * dotEase;
      dotPosRef.current.y +=
        (mouseRef.current.y - dotPosRef.current.y) * dotEase;

      cursor.style.transform = `translate3d(${cursorPosRef.current.x}px, ${cursorPosRef.current.y}px, 0)`;
      dot.style.transform = `translate3d(${dotPosRef.current.x}px, ${dotPosRef.current.y}px, 0)`;

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseover", onElementHover);
    };
  }, []); // Empty deps — runs once, never re-creates

  return (
    <>
      <div
        ref={cursorRef}
        className="hidden lg:block fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ marginLeft: -16, marginTop: -16, opacity: 0 }}
      >
        <div className="w-8 h-8 rounded-full border transition-all duration-300 border-stone-400/30 scale-100 bg-transparent" />
      </div>
      <div
        ref={dotRef}
        className="hidden lg:block fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ marginLeft: -3, marginTop: -3, opacity: 0 }}
      >
        <div className="w-1.5 h-1.5 rounded-full transition-colors duration-300 bg-stone-300" />
      </div>
    </>
  );
}
