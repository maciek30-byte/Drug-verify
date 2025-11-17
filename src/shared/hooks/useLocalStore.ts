import { useEffect, useRef } from "react";

interface UseLocalStoreOptions<T> {
  debounceMs?: number;
  serialize?: (value: T) => string;
  logErrors?: boolean;
}

export function useSyncWithLocalStore<T>(
  key: string,
  value: T,
  options: UseLocalStoreOptions<T> = {},
): void {
  const {
    debounceMs = 300,
    serialize = JSON.stringify,
    logErrors = true,
  } = options;

  const debounceTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    debounceTimeoutRef.current = window.setTimeout(() => {
      try {
        const serializedValue = serialize(value);
        localStorage.setItem(key, serializedValue);
      } catch (error) {
        if (logErrors) {
          console.warn(
            `useSyncWithLocalStore: Nie udało się zapisać "${key}" do localStorage`,
            error,
          );
        }
      }
    }, debounceMs);

    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, [value, key, debounceMs, serialize, logErrors]);
}

export function getFromLocalStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    if (item === null) {
      return defaultValue;
    }
    return JSON.parse(item) as T;
  } catch (error) {
    console.warn(`getFromLocalStorage: Nie udało się odczytać "${key}"`, error);
    return defaultValue;
  }
}
