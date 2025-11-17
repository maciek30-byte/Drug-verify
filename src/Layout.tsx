import { Outlet } from "react-router-dom";

import { InteractionBasket } from "./Domains/Basket/InterractionBasket.tsx";
import { MobileBasketButton } from "./Domains/Basket/components/MobileBasketDrawer.tsx";
import { Header } from "./shared/ui/components/Header.tsx";

export const Layout = () => {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header>
        <MobileBasketButton />
      </Header>

      <div className="flex-1 overflow-hidden">
        <div className="h-full container mx-auto p-4">
          <div className="h-full flex flex-col md:grid md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            <main className="flex-1 overflow-auto lg:overflow-visible md:col-span-2 lg:col-span-3">
              <Outlet />
            </main>

            <aside className="hidden lg:block lg:col-span-1">
              <div className="lg:sticky lg:top-4">
                <InteractionBasket />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};
