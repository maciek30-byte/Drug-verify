import type { DrugDetail, DrugListItemType } from "../../../shared/types.ts";
import type {
  ResponseDrugDetail,
  ResponseDrugListItemType,
} from "../loaders/types.ts";

export const mapDrugListItemData = (
  data: ResponseDrugListItemType,
): DrugListItemType => {
  return {
    id: data.id,
    name: data.nazwa,
    category: data.kategoria,
    substance: data.substancja,
  };
};

export const mapDrugsListData = (
  data: ResponseDrugListItemType[],
): DrugListItemType[] => {
  return data.map(mapDrugListItemData);
};

export const mapDrugDetailData = (data: ResponseDrugDetail): DrugDetail => {
  return {
    id: data.id,
    name: data.nazwa,
    category: data.kategoria,
    substance: data.substancja,
    description: data.opis,
    sideEffects: data.skutki_uboczne,
  };
};
