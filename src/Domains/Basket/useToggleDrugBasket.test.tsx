import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useToggleDrugBasket } from "./useToggleDrugBasket";
import * as BasketContext from "./context/BasketContext";

vi.mock("./context/BasketContext");

describe("useToggleDrugBasket", () => {
  const mockDispatch = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(BasketContext.useBasketDispatch).mockReturnValue(mockDispatch);
  });

  it("should return isInBasket as false when drug not in basket", () => {
    vi.mocked(BasketContext.useBasketIds).mockReturnValue(new Set());

    const { result } = renderHook(() =>
      useToggleDrugBasket("1", "Test Drug")
    );

    expect(result.current.isInBasket).toBe(false);
  });

  it("should return isInBasket as true when drug is in basket", () => {
    vi.mocked(BasketContext.useBasketIds).mockReturnValue(new Set(["1"]));

    const { result } = renderHook(() =>
      useToggleDrugBasket("1", "Test Drug")
    );

    expect(result.current.isInBasket).toBe(true);
  });

  it("should add drug when toggling and drug not in basket", () => {
    vi.mocked(BasketContext.useBasketIds).mockReturnValue(new Set());

    const { result } = renderHook(() =>
      useToggleDrugBasket("1", "Test Drug")
    );

    act(() => {
      result.current.toggleDrug();
    });

    expect(mockDispatch).toHaveBeenCalledWith({
      type: "ADD_DRUG",
      payload: { id: "1", name: "Test Drug" },
    });
  });

  it("should remove drug when toggling and drug is in basket", () => {
    vi.mocked(BasketContext.useBasketIds).mockReturnValue(new Set(["1"]));

    const { result } = renderHook(() =>
      useToggleDrugBasket("1", "Test Drug")
    );

    act(() => {
      result.current.toggleDrug();
    });

    expect(mockDispatch).toHaveBeenCalledWith({
      type: "REMOVE_DRUG",
      payload: { id: "1" },
    });
  });

  it("should handle different drug IDs", () => {
    vi.mocked(BasketContext.useBasketIds).mockReturnValue(new Set(["2"]));

    const { result } = renderHook(() =>
      useToggleDrugBasket("1", "Drug One")
    );

    expect(result.current.isInBasket).toBe(false);

    act(() => {
      result.current.toggleDrug();
    });

    expect(mockDispatch).toHaveBeenCalledWith({
      type: "ADD_DRUG",
      payload: { id: "1", name: "Drug One" },
    });
  });
});
