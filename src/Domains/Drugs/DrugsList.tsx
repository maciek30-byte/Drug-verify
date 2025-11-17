import { useLoaderData, useNavigation, useLocation } from "react-router";
import { Spinner } from "../../shared/ui/components/Spinner.tsx";
import { DrugListItem } from "./components/DrugsListItem.tsx";
import { useMemo } from "react";
import type { DrugListItemType } from "../../shared/types.ts";

interface DrugsListProps {
  searchQuery: string;
}

export const DrugsList = ({ searchQuery }: DrugsListProps) => {
  const drugsList = useLoaderData() as DrugListItemType[];
  const navigation = useNavigation();
  const location = useLocation();

  const filteredDrugs = useMemo(() => {
    if (!searchQuery) return drugsList;

    const lowerQuery = searchQuery.toLowerCase();
    return drugsList.filter((drug) =>
      drug.name.toLowerCase().includes(lowerQuery),
    );
  }, [drugsList, searchQuery]);

  const isRouteChanging =
    navigation.state === "loading" &&
    navigation.location?.pathname !== location.pathname;

  if (isRouteChanging) {
    return <Spinner />;
  }

  if (filteredDrugs.length === 0 && searchQuery) {
    return (
      <p className="text-gray-500 text-center py-8">
        Nie znaleziono leku "{searchQuery}"
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {filteredDrugs.map((drug) => (
        <DrugListItem
          key={drug.id}
          id={drug.id}
          name={drug.name}
          category={drug.category}
        />
      ))}
    </div>
  );
};
