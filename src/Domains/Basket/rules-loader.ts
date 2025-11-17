import {
  type InteractionItem,
  mapInteractionListData,
  type ResponseInteractionItem,
} from "./utils/languagePropertyMapper.ts";
import { API_ENDPOINTS } from "../../config/api.ts";
import { fetchWrapper } from "../../shared/api/fetchWrapper.ts";

export const fetchInteractions = async (): Promise<InteractionItem[]> => {
  const response = await fetchWrapper<ResponseInteractionItem[]>(
    API_ENDPOINTS.INTERACTIONS,
  );

  return mapInteractionListData(response);
};
