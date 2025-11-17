import { useState } from "react";
import { InteractionBasket } from "../InterractionBasket.tsx";
import { useBasketCount } from "../context/BasketContext.tsx";

export const MobileBasketButton = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const basketItemsCount = useBasketCount();

  const handleClick = () => {
    setIsDrawerOpen(true);
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="lg:hidden relative p-2 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors"
        aria-label="Otwórz koszyk"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        {basketItemsCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {basketItemsCount}
          </span>
        )}
      </button>

      <MobileBasketDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </>
  );
};

interface MobileBasketDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * The purpose of this component is change view on Mobile devices, which is different than desktop view
 *
 */
const MobileBasketDrawer = ({ isOpen, onClose }: MobileBasketDrawerProps) => {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden max-[900px]:portrait:block landscape:hidden"
        onClick={onClose}
      />

      <div className="fixed inset-0 lg:hidden bg-white z-50 shadow-xl transform transition-transform duration-300 ease-in-out overflow-y-auto portrait:inset-y-0 portrait:left-auto portrait:right-0 portrait:w-full portrait:max-w-md">
        <div className="p-4 h-full flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Koszyk Leków</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-md transition-colors"
              aria-label="Zamknij koszyk"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto">
            <InteractionBasket />
          </div>
        </div>
      </div>
    </>
  );
};
