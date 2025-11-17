export interface ResponseDrugListItemType {
  id: string;
  nazwa: string;
  kategoria: string;
  substancja: string;
}

export interface ResponseDrugDetail {
  id: string;
  nazwa: string;
  kategoria: string;
  substancja: string;
  opis: string;
  skutki_uboczne: string;
}
