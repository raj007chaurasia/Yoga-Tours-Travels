import { useState, useEffect } from 'react';

/**
 * Custom React hook to debounce a fast-changing state value.
 * Useful for delay-triggering network search queries until typing pauses.
 * 
 * @param {any} value - The input state value to debounce.
 * @param {number} delay - Timeout delay in milliseconds.
 * @returns {any} The debounced state value.
 */
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup timeout if value changes before delay window finishes
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
