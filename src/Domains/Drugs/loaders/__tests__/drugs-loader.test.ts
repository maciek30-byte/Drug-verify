import { describe, it, expect, vi, beforeEach } from "vitest";
import { drugsLoader } from "../drugs-loader";
import * as fetchWrapperModule from "../../../../shared/api/fetchWrapper";
import * as languageMapperModule from "../../utils/languagePropertyMapper";
import type { ResponseDrugListItemType } from "../types";

vi.mock("../../../../shared/api/fetchWrapper");
vi.mock("../../utils/languagePropertyMapper");

describe("drugsLoader", () => {
  const mockFetchWrapper = vi.mocked(fetchWrapperModule.fetchWrapper);
  const mockMapDrugsListData = vi.mocked(languageMapperModule.mapDrugsListData);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should fetch and map drugs data", async () => {
    const mockRawResponse: ResponseDrugListItemType[] = [
      {
        id: "1",
        nazwa: "Aspirin",
        kategoria: "Analgesic",
        substancja: "Acetylsalicylic acid",
      },
    ];

    const mockMappedData = [
      {
        id: "1",
        name: "Aspirin",
        category: "Analgesic",
        substance: "Acetylsalicylic acid",
      },
    ];

    mockFetchWrapper.mockResolvedValue(mockRawResponse);
    mockMapDrugsListData.mockReturnValue(mockMappedData);

    const result = await drugsLoader();

    expect(mockFetchWrapper).toHaveBeenCalledOnce();
    expect(mockMapDrugsListData).toHaveBeenCalledWith(mockRawResponse);
    expect(result).toEqual(mockMappedData);
  });

  it("should handle empty response", async () => {
    mockFetchWrapper.mockResolvedValue([]);
    mockMapDrugsListData.mockReturnValue([]);

    const result = await drugsLoader();

    expect(result).toEqual([]);
  });

  it("should propagate fetch errors", async () => {
    const error = new Error("Network error");
    mockFetchWrapper.mockRejectedValue(error);

    await expect(drugsLoader()).rejects.toThrow("Network error");
  });
});
