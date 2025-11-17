import { useSearchParams } from "react-router";
import { useState, useEffect } from "react";
import { useDebounce } from "./useDebounce.ts";

export function useSearchQuery(
  paramName: string = "q",
  debounceMs: number = 300
) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inputValue, setInputValue] = useState(
    searchParams.get(paramName) || ""
  );
  const debouncedValue = useDebounce(inputValue, debounceMs);

  // Sync input when URL changes (back/forward buttons)
  useEffect(() => {
    const urlValue = searchParams.get(paramName) || "";
    if (urlValue !== inputValue) {
      setInputValue(urlValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, paramName]);

  // Update URL when debounced value changes
  useEffect(() => {
    const currentUrlValue = searchParams.get(paramName) || "";
    if (debouncedValue !== currentUrlValue) {
      setSearchParams(
        (prev) => {
          if (debouncedValue) {
            prev.set(paramName, debouncedValue);
          } else {
            prev.delete(paramName);
          }
          return prev;
        },
        { replace: true }
      );
    }
  }, [debouncedValue, paramName, searchParams, setSearchParams]);

  return [inputValue, setInputValue] as const;
}
