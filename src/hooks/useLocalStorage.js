import { useState, useEffect } from 'react';

/**
 * Robust localStorage hook with error handling, schema validation fallback,
 * and automatic recovery from manual corruption.
 */
export function useLocalStorage(key, defaultValue, validator = null) {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item === null || item === undefined || item === 'undefined') {
        return defaultValue;
      }
      const parsed = JSON.parse(item);
      if (validator && typeof validator === 'function') {
        if (!validator(parsed)) {
          console.warn(`[useLocalStorage] Schema validation failed for key "${key}". Reverting to default.`);
          return defaultValue;
        }
      }
      return parsed;
    } catch (error) {
      console.warn(`[useLocalStorage] Corrupted data detected in "${key}". Auto-recovering with defaults:`, error);
      // Auto-heal localStorage
      try {
        window.localStorage.setItem(key, JSON.stringify(defaultValue));
      } catch (e) {
        // ignore
      }
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`[useLocalStorage] Error saving key "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
