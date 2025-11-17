export interface DrugListItemType {
  id: string;
  name: string;
  category: string;
  substance: string;
}

export interface DrugDetail {
  id: string;
  name: string;
  category: string;
  substance: string;
  description: string;
  sideEffects: string;
}

export interface ResponseInteraction {
  leki_id: string[];
  poziom: "wysoki" | "średni";
  opis: string;
}
