import { describe, it, expect, vi, beforeEach } from "vitest";
import { drugDetailsLoader } from "../drug-details-loader";
import * as fetchWrapperModule from "../../../../shared/api/fetchWrapper";
import * as languageMapperModule from "../../utils/languagePropertyMapper";
import type { ResponseDrugDetail } from "../types";
import type { DrugDetail } from "../../../../shared/types.ts";

vi.mock("../../../../shared/api/fetchWrapper");
vi.mock("../../utils/languagePropertyMapper");

describe("drugDetailsLoader", () => {
  const mockFetchWrapper = vi.mocked(fetchWrapperModule.fetchWrapper);
  const mockMapDrugDetailData = vi.mocked(
    languageMapperModule.mapDrugDetailData,
  );

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should fetch and map drug details", async () => {
    const mockRawResponse: ResponseDrugDetail = {
      id: "1",
      nazwa: "Aspirin",
      kategoria: "Analgesic",
      substancja: "Acetylsalicylic acid",
      opis: "Pain relief",
      skutki_uboczne: "Stomach upset",
    };

    const mockMappedData = {
      id: "1",
      name: "Aspirin",
      category: "Analgesic",
      substance: "Acetylsalicylic acid",
      description: "Pain relief",
      sideEffects: "Stomach upset",
    };

    mockFetchWrapper.mockResolvedValue(mockRawResponse);
    mockMapDrugDetailData.mockReturnValue(mockMappedData);

    const result = (await drugDetailsLoader({
      params: { id: "1" },
      request: new Request("http://localhost"),
      context: undefined,
      unstable_pattern: "",
    })) as unknown as DrugDetail;

    expect(mockFetchWrapper).toHaveBeenCalledOnce();
    expect(mockMapDrugDetailData).toHaveBeenCalledWith(mockRawResponse);
    expect(result).toEqual(mockMappedData);
  });

  it("should throw error when id is missing", async () => {
    await expect(
      drugDetailsLoader({
        params: {},
        request: new Request("http://localhost"),
        context: undefined,
        unstable_pattern: "",
      }),
    ).rejects.toThrow("Drug ID is required");
  });

  it("should propagate fetch errors", async () => {
    const error = new Error("Not found");
    mockFetchWrapper.mockRejectedValue(error);

    await expect(
      drugDetailsLoader({
        params: { id: "1" },
        request: new Request("http://localhost"),
        context: undefined,
        unstable_pattern: "",
      }),
    ).rejects.toThrow("Not found");
  });
});
