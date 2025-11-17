import { SearchIcon } from "../icons/icons.tsx";
import { Input } from "./Input.tsx";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <div className="flex flex-col gap-4">
      <h2>Znajdz Lek oraz sprawdz jego interakcje</h2>
      <div className="relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <SearchIcon />
        </div>
        <Input
          placeholder="Wyszukaj lek..."
          className="pl-10"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
};
