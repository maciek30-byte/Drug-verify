import { describe, it, expect } from "vitest";
import {
  mapDrugListItemData,
  mapDrugsListData,
  mapDrugDetailData,
} from "../languagePropertyMapper";
import type {
  ResponseDrugListItemType,
  ResponseDrugDetail,
} from "../../loaders/types";

describe("languagePropertyMapper - Drugs", () => {
  describe("mapDrugListItemData", () => {
    it("should map drug list item", () => {
      const input: ResponseDrugListItemType = {
        id: "1",
        nazwa: "Aspirin",
        kategoria: "Analgesic",
        substancja: "Acetylsalicylic acid",
      };

      const result = mapDrugListItemData(input);

      expect(result).toEqual({
        id: "1",
        name: "Aspirin",
        category: "Analgesic",
        substance: "Acetylsalicylic acid",
      });
    });
  });

  describe("mapDrugsListData", () => {
    it("should map empty array", () => {
      const result = mapDrugsListData([]);
      expect(result).toEqual([]);
    });

    it("should map multiple drugs", () => {
      const input: ResponseDrugListItemType[] = [
        {
          id: "1",
          nazwa: "Aspirin",
          kategoria: "Analgesic",
          substancja: "Acetylsalicylic acid",
        },
        {
          id: "2",
          nazwa: "Ibuprofen",
          kategoria: "NSAID",
          substancja: "Ibuprofen",
        },
      ];

      const result = mapDrugsListData(input);

      expect(result).toHaveLength(2);
      expect(result[0].name).toBe("Aspirin");
      expect(result[1].name).toBe("Ibuprofen");
    });
  });

  describe("mapDrugDetailData", () => {
    it("should map drug detail", () => {
      const input: ResponseDrugDetail = {
        id: "1",
        nazwa: "Aspirin",
        kategoria: "Analgesic",
        substancja: "Acetylsalicylic acid",
        opis: "Pain relief medication",
        skutki_uboczne: "Stomach upset",
      };

      const result = mapDrugDetailData(input);

      expect(result).toEqual({
        id: "1",
        name: "Aspirin",
        category: "Analgesic",
        substance: "Acetylsalicylic acid",
        description: "Pain relief medication",
        sideEffects: "Stomach upset",
      });
    });
  });
});
