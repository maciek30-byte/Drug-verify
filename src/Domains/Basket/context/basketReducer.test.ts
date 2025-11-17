import { describe, it, expect } from "vitest";
import { basketReducer } from "./basketReducer";
import type { BasketAction, BasketItemType } from "../basket.types";

describe("basketReducer", () => {
  const mockDrug: BasketItemType = {
    id: "1",
    name: "Test Drug",
  };

  const initialState = {
    items: [],
  };

  describe("ADD_DRUG", () => {
    it("should add a drug to empty basket", () => {
      const action: BasketAction = {
        type: "ADD_DRUG",
        payload: mockDrug,
      };

      const result = basketReducer(initialState, action);

      expect(result.items).toHaveLength(1);
      expect(result.items[0]).toEqual(mockDrug);
    });

    it("should add a drug to basket with existing items", () => {
      const existingDrug: BasketItemType = {
        id: "2",
        name: "Existing Drug",
      };

      const state = {
        items: [existingDrug],
      };

      const action: BasketAction = {
        type: "ADD_DRUG",
        payload: mockDrug,
      };

      const result = basketReducer(state, action);

      expect(result.items).toHaveLength(2);
      expect(result.items).toContainEqual(existingDrug);
      expect(result.items).toContainEqual(mockDrug);
    });

    it("should not add duplicate drug", () => {
      const state = {
        items: [mockDrug],
      };

      const action: BasketAction = {
        type: "ADD_DRUG",
        payload: mockDrug,
      };

      const result = basketReducer(state, action);

      expect(result).toBe(state);
      expect(result.items).toHaveLength(1);
    });
  });

  describe("REMOVE_DRUG", () => {
    it("should remove drug from basket", () => {
      const state = {
        items: [mockDrug],
      };

      const action: BasketAction = {
        type: "REMOVE_DRUG",
        payload: { id: "1" },
      };

      const result = basketReducer(state, action);

      expect(result.items).toHaveLength(0);
    });

    it("should remove only specified drug", () => {
      const drug2: BasketItemType = {
        id: "2",
        name: "Drug 2",
      };

      const state = {
        items: [mockDrug, drug2],
      };

      const action: BasketAction = {
        type: "REMOVE_DRUG",
        payload: { id: "1" },
      };

      const result = basketReducer(state, action);

      expect(result.items).toHaveLength(1);
      expect(result.items[0]).toEqual(drug2);
    });

    it("should handle removing non-existent drug", () => {
      const state = {
        items: [mockDrug],
      };

      const action: BasketAction = {
        type: "REMOVE_DRUG",
        payload: { id: "999" },
      };

      const result = basketReducer(state, action);

      expect(result.items).toHaveLength(1);
      expect(result.items[0]).toEqual(mockDrug);
    });
  });

  describe("Invalid action", () => {
    it("should throw error for unknown action type", () => {
      const invalidAction = {
        type: "INVALID_ACTION",
      } as unknown as BasketAction;

      expect(() => basketReducer(initialState, invalidAction)).toThrow(
        "Unhandled action type",
      );
    });
  });
});
