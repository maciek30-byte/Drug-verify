import type { DrugListItemType } from "../../shared/types.ts";

export type BasketItemType = Omit<DrugListItemType, "category" | "substance">;

export type BasketAction =
  | { type: "ADD_DRUG"; payload: BasketItemType }
  | { type: "REMOVE_DRUG"; payload: { id: string } };
