
'use client';

import { useState, useEffect, RefObject } from 'react';

// Simple debounce function
function debounce<F extends (...args: any[]) => any>(func: F, waitFor: number) {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  const debounced = (...args: Parameters<F>) => {
    if (timeout !== null) {
      clearTimeout(timeout);
      timeout = null;
    }
    timeout = setTimeout(() => func(...args), waitFor);
  };

  return debounced;
}

export function useContainerQuery(
  elementRef: RefObject<HTMLElement>,
  debounceMs = 100
) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!elementRef.current) return;

    const resizeObserver = new ResizeObserver(
      debounce((entries) => {
        if (!Array.isArray(entries) || entries.length === 0) {
          return;
        }
        const entry = entries[0];
        setSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }, debounceMs)
    );

    const currentElement = elementRef.current;
    resizeObserver.observe(currentElement);

    return () => {
      if (currentElement) {
        resizeObserver.unobserve(currentElement);
      }
      resizeObserver.disconnect();
    };
  }, [elementRef, debounceMs]);

  return size;
}
