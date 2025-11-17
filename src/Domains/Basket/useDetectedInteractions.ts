import { useState, useEffect, useMemo } from "react";
import { useBasketIds } from "./context/BasketContext.tsx";
import { fetchInteractions } from "./rules-loader.ts";
import type { InteractionItem } from "./utils/languagePropertyMapper.ts";

export const useDetectedInteractions = () => {
  const [allRules, setAllRules] = useState<InteractionItem[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const basketIds = useBasketIds();

  useEffect(() => {
    const loadRules = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const rules = await fetchInteractions();
        setAllRules(rules);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    if (basketIds.size > 0 && allRules === null && !isLoading) {
      loadRules();
    }
  }, [basketIds, allRules, isLoading]);

  const cartSet = basketIds;
  //@TODO we don't need shufle it like that, use Reducer for that state to be consistent

  const detectedInteractions = useMemo(() => {
    if (allRules === null || cartSet.size === 0) {
      return [];
    }

    return allRules.filter((rule) =>
      rule.drugs_id.every((lekId) => cartSet.has(lekId)),
    );
  }, [allRules, cartSet]);

  return {
    detectedInteractions,
    isLoading,
    error,
    basketSize: basketIds.size,
  };
};
