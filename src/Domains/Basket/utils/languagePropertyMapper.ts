export interface ResponseInteractionItem {
  leki_id: string[];
  poziom: "wysoki" | "średni";
  opis: string;
}

export interface InteractionItem {
  drugs_id: string[];
  level: "wysoki" | "średni";
  description: string;
}

const mapInteractionItemData = (
  data: ResponseInteractionItem,
): InteractionItem => {
  return {
    drugs_id: data.leki_id,
    level: data.poziom,
    description: data.opis,
  };
};

export const mapInteractionListData = (
  data: ResponseInteractionItem[],
): InteractionItem[] => {
  return data.map(mapInteractionItemData);
};
