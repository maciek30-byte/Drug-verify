import { createBrowserRouter } from "react-router";

import { DrugsDetailsModal } from "../drugs/drugs-details-modal/DrugsDetailsModal.tsx";
import { drugsLoader } from "../drugs/router-loaders/drugs-loader.ts";
import { drugDetailsLoader } from "../drugs/router-loaders/drug-details-loader.ts";
import { DrugsPage } from "../drugs/DrugsPage.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <DrugsPage />,
    loader: drugsLoader,
    children: [
      {
        path: "lek/:id",
        element: <DrugsDetailsModal />,
        loader: drugDetailsLoader,
      },
    ],
  },
]);
