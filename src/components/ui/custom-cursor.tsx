'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Detect if the device has a fine pointer (mouse)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      cursor.style.display = 'none';
      return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = window.innerWidth / 2;
    let cursorY = window.innerHeight / 2;
    let isHovering = false;

    // Set initial position
    gsap.set(cursor, { x: cursorX, y: cursorY });

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement;
      // Check if we are hovering over anything interactive
      const isInteractable = target.closest('a, button, [data-glow], [data-magnetic]');
      
      if (isInteractable && !isHovering) {
        isHovering = true;
        gsap.to(cursor, { 
          scale: 3, 
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          duration: 0.3 
        });
      } else if (!isInteractable && isHovering) {
        isHovering = false;
        gsap.to(cursor, { 
          scale: 1, 
          backgroundColor: 'white',
          border: '0px solid transparent',
          duration: 0.3 
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    // Render loop for smooth cursor trailing
    const render = () => {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      
      gsap.set(cursor, {
        x: cursorX,
        y: cursorY,
      });

      requestAnimationFrame(render);
    };
    
    requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white mix-blend-difference"
      style={{ willChange: 'transform' }}
    />
  );
}
