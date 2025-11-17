import { useCallback } from "react";
import { useBasketDispatch } from "./context/BasketContext.tsx";
import { useBasketIds } from "./context/BasketContext.tsx";

/**
 * Custom hook for toggling a drug in the Basket purpose is to avoid double calculations and code repeat
 */
export function useToggleDrugBasket(drugId: string, drugName: string) {
  const dispatch = useBasketDispatch();
  const basketIds = useBasketIds();

  const isInBasket = basketIds.has(drugId);

  const toggleDrug = useCallback(() => {
    dispatch({
      type: isInBasket ? "REMOVE_DRUG" : "ADD_DRUG",
      payload: { id: drugId, ...(isInBasket ? {} : { name: drugName }) }
    });
  }, [dispatch, drugId, drugName, isInBasket]);

  return { toggleDrug, isInBasket };
}
