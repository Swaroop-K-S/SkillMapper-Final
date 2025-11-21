
'use client';

import { useState, useEffect, useRef, useCallback, RefObject } from 'react';

interface Size {
  width: number;
  height: number;
}

interface UseResizableProps {
  ref: RefObject<HTMLElement>;
  initialSize?: Size;
  minSize?: Size;
  maxSize?: Size;
}

export function useResizable({
  ref,
  initialSize = { width: 350, height: 500 },
  minSize = { width: 300, height: 300 },
  maxSize: initialMaxSize,
}: UseResizableProps) {
  const [size, setSize] = useState<Size>(initialSize);
  const [isResizing, setIsResizing] = useState(false);
  const startPosition = useRef({ x: 0, y: 0 });
  const startSize = useRef<Size>({ width: 0, height: 0 });
  
  const [maxSize, setMaxSize] = useState(initialMaxSize);

  useEffect(() => {
    // Set maxSize only on the client-side
    if (!initialMaxSize) {
        setMaxSize({ width: window.innerWidth, height: window.innerHeight });
    }
  }, [initialMaxSize]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
    startPosition.current = { x: e.clientX, y: e.clientY };
    if (ref.current) {
        startSize.current = {
            width: ref.current.offsetWidth,
            height: ref.current.offsetHeight,
        };
    }
  }, [ref]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;

      const dx = startPosition.current.x - e.clientX;
      const dy = startPosition.current.y - e.clientY;

      let newWidth = startSize.current.width + dx;
      let newHeight = startSize.current.height + dy;

      // Enforce constraints
      if (minSize) {
        newWidth = Math.max(minSize.width, newWidth);
        newHeight = Math.max(minSize.height, newHeight);
      }
      if (maxSize) {
        newWidth = Math.min(maxSize.width, newWidth);
        newHeight = Math.min(maxSize.height, newHeight);
      }
      
      setSize({ width: newWidth, height: newHeight });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, minSize, maxSize]);
  
  return { size, isResizing, handleMouseDown };
}
