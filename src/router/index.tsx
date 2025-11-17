import { createBrowserRouter } from "react-router-dom";
import { drugsLoader } from "../Domains/Drugs/loaders/drugs-loader.ts";
import { Layout } from "../Layout.tsx";
import { DrugsListPage } from "../Domains/Drugs/DrugsListPage.tsx";
import { DrugDetails } from "../Domains/Drugs/components/DrugsDetails.tsx";
import { drugDetailsLoader } from "../Domains/Drugs/loaders/drug-details-loader.ts";
import { RouteErrorBoundary } from "../shared/ui/components/RouteErrorBoundary.tsx";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        path: "/",
        element: <DrugsListPage />,
        loader: drugsLoader,
      },
      {
        path: "lek/:id",
        element: <DrugDetails />,
        loader: drugDetailsLoader,
      },
    ],
  },
]);
