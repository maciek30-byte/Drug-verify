import { describe, it, expect } from "vitest";
import {
  mapInteractionListData,
  type ResponseInteractionItem,
  type InteractionItem,
} from "../languagePropertyMapper";

describe("languagePropertyMapper - Basket", () => {
  describe("mapInteractionListData", () => {
    it("should map empty array", () => {
      const result = mapInteractionListData([]);
      expect(result).toEqual([]);
    });

    it("should map single interaction", () => {
      const input: ResponseInteractionItem[] = [
        {
          leki_id: ["1", "2"],
          poziom: "wysoki",
          opis: "Severe interaction",
        },
      ];

      const expected: InteractionItem[] = [
        {
          drugs_id: ["1", "2"],
          level: "wysoki",
          description: "Severe interaction",
        },
      ];

      const result = mapInteractionListData(input);
      expect(result).toEqual(expected);
    });

    it("should map multiple interactions", () => {
      const input: ResponseInteractionItem[] = [
        {
          leki_id: ["1", "2"],
          poziom: "wysoki",
          opis: "High interaction",
        },
        {
          leki_id: ["3", "4"],
          poziom: "średni",
          opis: "Medium interaction",
        },
      ];

      const result = mapInteractionListData(input);

      expect(result).toHaveLength(2);
      expect(result[0].drugs_id).toEqual(["1", "2"]);
      expect(result[0].level).toBe("wysoki");
      expect(result[1].drugs_id).toEqual(["3", "4"]);
      expect(result[1].level).toBe("średni");
    });

    it("should handle multiple drug IDs", () => {
      const input: ResponseInteractionItem[] = [
        {
          leki_id: ["1", "2", "3", "4"],
          poziom: "wysoki",
          opis: "Multiple drugs interaction",
        },
      ];

      const result = mapInteractionListData(input);

      expect(result[0].drugs_id).toEqual(["1", "2", "3", "4"]);
    });
  });
});
