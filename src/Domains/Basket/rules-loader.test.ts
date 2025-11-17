import { describe, it, expect, vi, beforeEach } from "vitest";
import { fetchInteractions } from "./rules-loader";
import * as fetchWrapperModule from "../../shared/api/fetchWrapper";
import * as languageMapperModule from "./utils/languagePropertyMapper";
import type { ResponseInteractionItem } from "./utils/languagePropertyMapper";

vi.mock("../../shared/api/fetchWrapper");
vi.mock("./utils/languagePropertyMapper", async () => {
  const actual = await vi.importActual("./utils/languagePropertyMapper");
  return {
    ...actual,
    mapInteractionListData: vi.fn(),
  };
});

describe("fetchInteractions", () => {
  const mockFetchWrapper = vi.mocked(fetchWrapperModule.fetchWrapper);
  const mockMapInteractionListData = vi.mocked(
    languageMapperModule.mapInteractionListData,
  );

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should fetch and map interactions data", async () => {
    const mockRawResponse: ResponseInteractionItem[] = [
      {
        leki_id: ["1", "2"],
        poziom: "wysoki",
        opis: "Dangerous interaction",
      },
    ];

    const mockMappedData = [
      {
        drugs_id: ["1", "2"],
        level: "wysoki" as const,
        description: "Dangerous interaction",
      },
    ];

    mockFetchWrapper.mockResolvedValue(mockRawResponse);
    mockMapInteractionListData.mockReturnValue(mockMappedData);

    const result = await fetchInteractions();

    expect(mockFetchWrapper).toHaveBeenCalledOnce();
    expect(mockMapInteractionListData).toHaveBeenCalledWith(mockRawResponse);
    expect(result).toEqual(mockMappedData);
  });

  it("should handle empty response", async () => {
    mockFetchWrapper.mockResolvedValue([]);
    mockMapInteractionListData.mockReturnValue([]);

    const result = await fetchInteractions();

    expect(result).toEqual([]);
  });

  it("should propagate fetch errors", async () => {
    const error = new Error("Network error");
    mockFetchWrapper.mockRejectedValue(error);

    await expect(fetchInteractions()).rejects.toThrow("Network error");
  });
});
