import type { BasketAction, BasketItemType } from "../basket.types.ts";
import {
  createContext,
  type Dispatch,
  type ReactNode,
  use,
  useMemo,
  useReducer,
} from "react";
import { basketReducer } from "./basketReducer.ts";
import {
  getFromLocalStorage,
  useSyncWithLocalStore,
} from "../../../shared/hooks/useLocalStore.ts";

interface BasketStateValue {
  items: BasketItemType[];
}

interface BasketProviderProps {
  children: ReactNode;
}

const BASKET_STORAGE_KEY = "Drugs-Basket";

const initialState: BasketStateValue = {
  items: [],
};

const BasketStateContext = createContext<BasketStateValue | undefined>(
  undefined,
);
const BasketDispatchContext = createContext<Dispatch<BasketAction> | undefined>(
  undefined,
);

export function BasketProvider({ children }: BasketProviderProps) {
  const [state, dispatch] = useReducer(
    basketReducer,
    initialState,
    (initial) => {
      return getFromLocalStorage<BasketStateValue>(BASKET_STORAGE_KEY, initial);
    },
  );

  useSyncWithLocalStore(BASKET_STORAGE_KEY, state, {
    debounceMs: 300,
  });

  return (
    <BasketStateContext.Provider value={state}>
      <BasketDispatchContext.Provider value={dispatch}>
        {children}
      </BasketDispatchContext.Provider>
    </BasketStateContext.Provider>
  );
}

export function useBasketState() {
  const context = use(BasketStateContext);
  if (!context) {
    throw new Error("useBasketState must be used within BasketProvider");
  }
  return context;
}

export function useBasketDispatch() {
  const context = use(BasketDispatchContext);
  if (!context) {
    throw new Error("useBasketDispatch must be used within BasketProvider");
  }
  return context;
}

export const useBasketIds = (): Set<string> => {
  const { items } = useBasketState();
  return useMemo(() => new Set(items.map((item) => item.id)), [items]);
};

export const useBasketCount = (): number => {
  const { items } = useBasketState();
  return useMemo(() => items.length, [items.length]);
};
