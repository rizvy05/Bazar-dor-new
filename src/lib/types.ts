export interface Market {
  market: string;
  division: string;
  min: number;
  max: number;
  avg?: number;
}

export interface ProductChange {
  dir: "up" | "down" | "flat" | "same" | string;
  pct?: number;
  amount?: number;
}

export interface Product {
  id?: number | string;
  _id?: string;
  slug?: string;
  nameBn: string;
  category?: string;
  categoryNameBn?: string;
  categoryIcon?: string;
  unit: string;
  image?: string;
  today: number;
  yesterday?: number;
  lastWeek?: number;
  lastMonth?: number;
  change?: ProductChange;
  markets?: Market[];
}

export interface Category {
  id: string;
  slug: string;
  nameBn: string;
  icon: string;
}
