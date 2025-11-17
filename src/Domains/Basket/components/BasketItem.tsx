import { memo } from "react";
import { Button } from "../../../shared/ui/components/Button.tsx";
import { TrashIcon } from "../../../shared/ui/icons/icons.tsx";

interface BasketItemProps {
  id: string;
  name: string;
  onRemove: (drugId: string) => void;
}

const BasketItemComponent = ({ id, name, onRemove }: BasketItemProps) => {
  return (
    <div className="flex justify-between items-center py-2">
      <span className="text-gray-800 font-medium">{name}</span>
      <Button
        variant="danger"
        className="px-2 py-1 text-sm"
        icon={<TrashIcon />}
        onClick={() => onRemove(id)}
      />
    </div>
  );
};

export const BasketItem = memo(BasketItemComponent);
