import type { LoaderFunctionArgs } from "react-router";
import type { DrugDetail } from "../../../shared/types.ts";
import type { ResponseDrugDetail } from "./types.ts";
import { mapDrugDetailData } from "../utils/languagePropertyMapper.ts";
import { API_ENDPOINTS } from "../../../config/api.ts";
import { fetchWrapper } from "../../../shared/api/fetchWrapper.ts";

export const drugDetailsLoader = async ({
  params,
}: LoaderFunctionArgs): Promise<DrugDetail> => {
  const { id } = params;

  if (!id) {
    throw new Error("Drug ID is required");
  }

  const rawResponse = await fetchWrapper<ResponseDrugDetail>(
    `${API_ENDPOINTS.DRUGS}/${id}`,
  );

  return mapDrugDetailData(rawResponse);
};
