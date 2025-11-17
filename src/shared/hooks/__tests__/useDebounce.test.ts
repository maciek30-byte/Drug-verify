import { describe, it, expect } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useDebounce } from "../useDebounce";

describe("useDebounce", () => {
  it("should return initial value immediately", () => {
    const { result } = renderHook(() => useDebounce("test", 100));
    expect(result.current).toBe("test");
  });

  it("should debounce value changes", async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: "initial", delay: 50 },
      }
    );

    expect(result.current).toBe("initial");

    rerender({ value: "updated", delay: 50 });
    expect(result.current).toBe("initial");

    await waitFor(() => expect(result.current).toBe("updated"), {
      timeout: 200,
    });
  });

  it("should handle number values", async () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 50),
      {
        initialProps: { value: 1 },
      }
    );

    expect(result.current).toBe(1);

    rerender({ value: 2 });

    await waitFor(() => expect(result.current).toBe(2), { timeout: 200 });
  });

  it("should handle object values", async () => {
    const obj1 = { name: "test1" };
    const obj2 = { name: "test2" };

    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 50),
      {
        initialProps: { value: obj1 },
      }
    );

    expect(result.current).toBe(obj1);

    rerender({ value: obj2 });

    await waitFor(() => expect(result.current).toBe(obj2), { timeout: 200 });
  });
});
