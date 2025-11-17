import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useDetectedInteractions } from "./useDetectedInteractions";
import * as BasketContext from "./context/BasketContext";
import * as rulesLoader from "./rules-loader";
import type { InteractionItem } from "./utils/languagePropertyMapper";

vi.mock("./context/BasketContext");
vi.mock("./rules-loader");

describe("useDetectedInteractions", () => {
  const mockRules: InteractionItem[] = [
    {
      drugs_id: ["1", "2"],
      level: "wysoki",
      description: "Interaction 1",
    },
    {
      drugs_id: ["2", "3"],
      level: "średni",
      description: "Interaction 2",
    },
    {
      drugs_id: ["1", "3"],
      level: "wysoki",
      description: "Interaction 3",
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return empty interactions when basket is empty", () => {
    vi.mocked(BasketContext.useBasketIds).mockReturnValue(new Set());

    const { result } = renderHook(() => useDetectedInteractions());

    expect(result.current.detectedInteractions).toEqual([]);
    expect(result.current.basketSize).toBe(0);
    expect(result.current.isLoading).toBe(false);
  });

  it("should load rules when basket has items", async () => {
    vi.mocked(BasketContext.useBasketIds).mockReturnValue(new Set(["1"]));
    vi.mocked(rulesLoader.fetchInteractions).mockResolvedValue(mockRules);

    const { result } = renderHook(() => useDetectedInteractions());

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(rulesLoader.fetchInteractions).toHaveBeenCalledOnce();
  });

  it("should detect interactions for drugs in basket", async () => {
    vi.mocked(BasketContext.useBasketIds).mockReturnValue(new Set(["1", "2"]));
    vi.mocked(rulesLoader.fetchInteractions).mockResolvedValue(mockRules);

    const { result } = renderHook(() => useDetectedInteractions());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.detectedInteractions).toEqual([
      {
        drugs_id: ["1", "2"],
        level: "wysoki",
        description: "Interaction 1",
      },
    ]);
  });

  it("should detect multiple interactions", async () => {
    vi.mocked(BasketContext.useBasketIds).mockReturnValue(
      new Set(["1", "2", "3"])
    );
    vi.mocked(rulesLoader.fetchInteractions).mockResolvedValue(mockRules);

    const { result } = renderHook(() => useDetectedInteractions());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.detectedInteractions).toHaveLength(3);
  });

  it("should handle loading error", async () => {
    const mockError = new Error("Failed to load");
    vi.mocked(BasketContext.useBasketIds).mockReturnValue(new Set(["1"]));
    vi.mocked(rulesLoader.fetchInteractions).mockRejectedValue(mockError);

    const { result } = renderHook(() => useDetectedInteractions());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toEqual(mockError);
    expect(result.current.detectedInteractions).toEqual([]);
  });

  it("should not reload rules if already loaded", async () => {
    vi.mocked(BasketContext.useBasketIds).mockReturnValue(new Set(["1", "2"]));
    vi.mocked(rulesLoader.fetchInteractions).mockResolvedValue(mockRules);

    const { rerender } = renderHook(() => useDetectedInteractions());

    await waitFor(() => {
      expect(rulesLoader.fetchInteractions).toHaveBeenCalledOnce();
    });

    rerender();

    expect(rulesLoader.fetchInteractions).toHaveBeenCalledOnce();
  });
});
