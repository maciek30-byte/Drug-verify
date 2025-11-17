import type { ResponseDrugListItemType } from "./types.ts";
import type { DrugListItemType } from "../../../shared/types.ts";
import { mapDrugsListData } from "../utils/languagePropertyMapper.ts";
import { API_ENDPOINTS } from "../../../config/api.ts";
import { fetchWrapper } from "../../../shared/api/fetchWrapper.ts";

export const drugsLoader = async (): Promise<DrugListItemType[]> => {
  const rawResponse = await fetchWrapper<ResponseDrugListItemType[]>(
    API_ENDPOINTS.DRUGS,
  );

  return mapDrugsListData(rawResponse);
};
