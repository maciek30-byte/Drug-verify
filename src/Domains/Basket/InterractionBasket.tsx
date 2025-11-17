import { useCallback } from "react";
import { Card } from "../../shared/ui/components/Card.tsx";
import { BasketItem } from "./components/BasketItem.tsx";
import { useBasketDispatch, useBasketState } from "./context/BasketContext.tsx";
import { DrugsInteractions } from "./components/DrugsInteractions.tsx";

export const InteractionBasket = () => {
  const { items } = useBasketState();
  const dispatch = useBasketDispatch();

  const handleRemove = useCallback(
    (drugId: string) => {
      dispatch({ type: "REMOVE_DRUG", payload: { id: drugId } });
    },
    [dispatch],
  );

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4 text-gray-900">Koszyk Leków</h2>
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-800">
          Leki w koszyku
        </h3>
        {items.length === 0 ? (
          <p className="text-gray-500 italic">Brak leków w koszyku</p>
        ) : (
          <div className="divide-y divide-gray-200">
            {items.map((item) => (
              <BasketItem
                key={item.id}
                id={item.id}
                name={item.name}
                onRemove={handleRemove}
              />
            ))}
          </div>
        )}
      </div>

      <DrugsInteractions />
    </Card>
  );
};
