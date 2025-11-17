import { Link } from "react-router-dom";
import { memo } from "react";
import { MinusIcon, PlusIcon } from "../../../shared/ui/icons/icons.tsx";
import { Card } from "../../../shared/ui/components/Card.tsx";
import { Button } from "../../../shared/ui/components/Button.tsx";
import { useToggleDrugBasket } from "../../Basket/useToggleDrugBasket.ts";

interface DrugListItemProps {
  id: string;
  name: string;
  category: string;
}

const DrugListItemComponent = ({ id, name, category }: DrugListItemProps) => {
  const { toggleDrug, isInBasket } = useToggleDrugBasket(id, name);

  return (
    <Card padding={false}>
      <div className="p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <div className="flex-1">
          <Link
            to={`/lek/${id}`}
            className="text-lg font-semibold text-blue-600 hover:underline block mb-1"
          >
            {name}
          </Link>
          <p className="text-gray-500 text-sm">{category}</p>
        </div>
        <Button
          variant={isInBasket ? "secondary" : "primary"}
          icon={isInBasket ? <MinusIcon /> : <PlusIcon />}
          className="sm:w-auto"
          onClick={toggleDrug}
        >
          {isInBasket ? "Usuń" : "Dodaj"}
        </Button>
      </div>
    </Card>
  );
};

export const DrugListItem = memo(
  DrugListItemComponent,
  (prevProps, nextProps) => {
    // Only re-render if these specific props change
    return (
      prevProps.id === nextProps.id &&
      prevProps.name === nextProps.name &&
      prevProps.category === nextProps.category
    );
  },
);
