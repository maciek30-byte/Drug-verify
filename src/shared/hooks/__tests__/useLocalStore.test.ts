import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook } from "@testing-library/react";
import { useSyncWithLocalStore, getFromLocalStorage } from "../useLocalStore";

describe("useLocalStore", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("useSyncWithLocalStore", () => {
    it("should save value to localStorage after debounce", () => {
      const key = "test-key";
      const value = { name: "Test" };

      renderHook(() => useSyncWithLocalStore(key, value));

      expect(localStorage.getItem(key)).toBeNull();

      vi.advanceTimersByTime(300);

      expect(localStorage.getItem(key)).toBe(JSON.stringify(value));
    });

    it("should use custom debounce time", () => {
      const key = "test-key";
      const value = "test-value";

      renderHook(() =>
        useSyncWithLocalStore(key, value, { debounceMs: 500 })
      );

      vi.advanceTimersByTime(300);
      expect(localStorage.getItem(key)).toBeNull();

      vi.advanceTimersByTime(200);
      expect(localStorage.getItem(key)).toBe(JSON.stringify(value));
    });

    it("should debounce multiple updates", () => {
      const key = "test-key";
      let value = 1;

      const { rerender } = renderHook(() => useSyncWithLocalStore(key, value));

      value = 2;
      rerender();

      value = 3;
      rerender();

      vi.advanceTimersByTime(100);
      expect(localStorage.getItem(key)).toBeNull();

      vi.advanceTimersByTime(200);
      expect(localStorage.getItem(key)).toBe("3");
    });

    it("should use custom serializer", () => {
      const key = "test-key";
      const value = { name: "Test" };
      const customSerializer = (val: typeof value) => `custom:${val.name}`;

      renderHook(() =>
        useSyncWithLocalStore(key, value, { serialize: customSerializer })
      );

      vi.advanceTimersByTime(300);

      expect(localStorage.getItem(key)).toBe("custom:Test");
    });

    it("should handle serialization errors", () => {
      const consoleWarnSpy = vi
        .spyOn(console, "warn")
        .mockImplementation(() => {});
      const key = "test-key";
      const value = { name: "Test" };
      const errorSerializer = () => {
        throw new Error("Serialization error");
      };

      renderHook(() =>
        useSyncWithLocalStore(key, value, { serialize: errorSerializer })
      );

      vi.advanceTimersByTime(300);

      expect(consoleWarnSpy).toHaveBeenCalled();
      expect(localStorage.getItem(key)).toBeNull();

      consoleWarnSpy.mockRestore();
    });

    it("should not log errors when logErrors is false", () => {
      const consoleWarnSpy = vi
        .spyOn(console, "warn")
        .mockImplementation(() => {});
      const key = "test-key";
      const value = { name: "Test" };
      const errorSerializer = () => {
        throw new Error("Serialization error");
      };

      renderHook(() =>
        useSyncWithLocalStore(key, value, {
          serialize: errorSerializer,
          logErrors: false,
        })
      );

      vi.advanceTimersByTime(300);

      expect(consoleWarnSpy).not.toHaveBeenCalled();

      consoleWarnSpy.mockRestore();
    });

    it("should cleanup timeout on unmount", () => {
      const key = "test-key";
      const value = "test";

      const { unmount } = renderHook(() => useSyncWithLocalStore(key, value));

      unmount();

      vi.advanceTimersByTime(300);

      expect(localStorage.getItem(key)).toBeNull();
    });
  });

  describe("getFromLocalStorage", () => {
    it("should return stored value", () => {
      const key = "test-key";
      const value = { name: "Test" };
      localStorage.setItem(key, JSON.stringify(value));

      const result = getFromLocalStorage(key, {});

      expect(result).toEqual(value);
    });

    it("should return default value when key does not exist", () => {
      const defaultValue = { name: "Default" };

      const result = getFromLocalStorage("non-existent", defaultValue);

      expect(result).toEqual(defaultValue);
    });

    it("should return default value on parse error", () => {
      const consoleWarnSpy = vi
        .spyOn(console, "warn")
        .mockImplementation(() => {});
      const key = "test-key";
      const defaultValue = { name: "Default" };
      localStorage.setItem(key, "invalid-json");

      const result = getFromLocalStorage(key, defaultValue);

      expect(result).toEqual(defaultValue);
      expect(consoleWarnSpy).toHaveBeenCalled();

      consoleWarnSpy.mockRestore();
    });

    it("should handle different data types", () => {
      const stringKey = "string-key";
      const numberKey = "number-key";
      const arrayKey = "array-key";

      localStorage.setItem(stringKey, JSON.stringify("test"));
      localStorage.setItem(numberKey, JSON.stringify(123));
      localStorage.setItem(arrayKey, JSON.stringify([1, 2, 3]));

      expect(getFromLocalStorage(stringKey, "")).toBe("test");
      expect(getFromLocalStorage(numberKey, 0)).toBe(123);
      expect(getFromLocalStorage(arrayKey, [])).toEqual([1, 2, 3]);
    });
  });
});
