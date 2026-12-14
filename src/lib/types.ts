export type StoreId = "njk" | "info";
export type Category = "inktank" | "scanner" | "laser";
export type Brand = "epson" | "canon" | "hp";
export type Period = "day" | "month" | "year";
export type TabId = "catat" | "rekap" | "saingan" | "analisis";

export type Sale = {
  id: string;
  storeId: StoreId;
  date: string;
  category: Category;
  model: string;
  qty: number;
  at: number;
};

export type RivalSale = {
  id: string;
  storeId: StoreId;
  date: string;
  brand: Brand;
  category: Category;
  model: string;
  qty: number;
  at: number;
};
