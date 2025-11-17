import type { BasketAction, BasketItemType } from "../basket.types.ts";

interface BasketState {
  items: BasketItemType[];
}

export function basketReducer(
  state: BasketState,
  action: BasketAction,
): BasketState {
  switch (action.type) {
    case "ADD_DRUG":
      if (state.items.some((item) => item.id === action.payload.id)) {
        return state;
      }
      return {
        ...state,
        items: [...state.items, action.payload],
      };

    case "REMOVE_DRUG":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.id),
      };

    default:
      throw new Error(`Unhandled action type: ${action}`);
  }
}
