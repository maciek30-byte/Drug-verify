import { DrugsList } from "./DrugsList.tsx";
import { SearchBar } from "../../shared/ui/components/SearchBar.tsx";
import { useSearchQuery } from "../../shared/hooks/useSearchQuery.ts";

export const DrugsListPage = () => {
  const [searchQuery, setSearchQuery] = useSearchQuery();

  return (
    <>
      <div className="sticky top-0 z-40 bg-gray-50 pb-4">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>
      <DrugsList searchQuery={searchQuery} />
    </>
  );
};
