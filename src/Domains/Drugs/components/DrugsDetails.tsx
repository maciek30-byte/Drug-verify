import { Card } from "../../../shared/ui/components/Card.tsx";
import { Button } from "../../../shared/ui/components/Button.tsx";
import {
  ArrowLeftIcon,
  MinusIcon,
  PlusIcon,
} from "../../../shared/ui/icons/icons.tsx";
import { useLoaderData, useNavigate, useNavigation } from "react-router";
import { Spinner } from "../../../shared/ui/components/Spinner.tsx";
import type { DrugDetail } from "../../../shared/types.ts";
import { useToggleDrugBasket } from "../../Basket/useToggleDrugBasket.ts";

export const DrugDetails = () => {
  const { name, category, description, substance, sideEffects, id } =
    useLoaderData() as DrugDetail;

  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  const navigate = useNavigate();
  const { toggleDrug, isInBasket } = useToggleDrugBasket(id, name);

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <Card className="p-4 md:p-6">
      <div className="mb-4">
        <Button
          variant="secondary"
          onClick={() => navigate(-1)} // Go back in browser history
          icon={<ArrowLeftIcon />}
          className="w-auto"
        >
          Powrót
        </Button>
      </div>

      <h1 className="text-3xl font-bold mb-2 text-gray-900">{name}</h1>
      <p className="text-lg text-gray-500 mb-4">{category}</p>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mt-4 mb-2 text-gray-900">Opis</h2>
        <p className="text-gray-700 leading-relaxed">{description}</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mt-4 mb-2 text-gray-900">
          Substancja czynna
        </h2>
        <p className="text-gray-700">{substance}</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mt-4 mb-2 text-gray-900">
          Efekty Uboczne
        </h2>
        <p className="text-gray-700">{sideEffects}</p>
      </div>

      <Button
        variant={isInBasket ? "secondary" : "primary"}
        icon={isInBasket ? <MinusIcon /> : <PlusIcon />}
        className="w-full sm:w-auto"
        onClick={toggleDrug}
      >
        {isInBasket ? "Usuń z koszyka" : "Dodaj do koszyka"}
      </Button>
    </Card>
  );
};
