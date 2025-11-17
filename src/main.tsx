import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { BasketProvider } from "./Domains/Basket/context/BasketContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BasketProvider>
      <RouterProvider router={router} />
    </BasketProvider>
  </StrictMode>,
);
