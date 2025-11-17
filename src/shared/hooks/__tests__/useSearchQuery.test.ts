import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useSearchQuery } from "../useSearchQuery";
import * as ReactRouter from "react-router";

vi.mock("react-router", async () => {
  const actual = await vi.importActual("react-router");
  return {
    ...actual,
    useSearchParams: vi.fn(),
  };
});

vi.mock("../useDebounce", () => ({
  useDebounce: (value: string) => value,
}));

describe("useSearchQuery", () => {
  const mockSetSearchParams = vi.fn();
  const mockSearchParams = new URLSearchParams();

  beforeEach(() => {
    vi.clearAllMocks();
    mockSearchParams.toString = () => "";
    mockSearchParams.get = vi.fn(() => null);
    vi.mocked(ReactRouter.useSearchParams).mockReturnValue([
      mockSearchParams as URLSearchParams,
      mockSetSearchParams,
    ]);
  });

  it("should initialize with empty value", () => {
    const { result } = renderHook(() => useSearchQuery());

    expect(result.current[0]).toBe("");
  });

  it("should initialize with value from URL", () => {
    mockSearchParams.get = vi.fn((key) => (key === "q" ? "test" : null));

    const { result } = renderHook(() => useSearchQuery());

    expect(result.current[0]).toBe("test");
  });

  it("should update input value", () => {
    const { result } = renderHook(() => useSearchQuery());

    act(() => {
      result.current[1]("new value");
    });

    expect(result.current[0]).toBe("new value");
  });

  it("should use custom param name", () => {
    mockSearchParams.get = vi.fn((key) => (key === "search" ? "custom" : null));

    const { result } = renderHook(() => useSearchQuery("search"));

    expect(result.current[0]).toBe("custom");
  });
});
