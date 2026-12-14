import type { Brand, Category, StoreId } from "@/lib/types";

export const STORES: { id: StoreId; name: string; short: string }[] = [
  { id: "njk", name: "Nusantara Jaya Komputer", short: "Nusantara Jaya" },
  { id: "info", name: "Info Komputer", short: "Info Komputer" },
];

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "inktank", label: "Ink tank" },
  { id: "scanner", label: "Scanner" },
  { id: "laser", label: "Laser" },
];

export const BRANDS: { id: Brand; label: string }[] = [
  { id: "epson", label: "Epson" },
  { id: "canon", label: "Canon" },
  { id: "hp", label: "HP" },
];

export const CATEGORY_LABEL: Record<Category, string> = {
  inktank: "Ink tank",
  scanner: "Scanner",
  laser: "Laser",
};

export const BRAND_LABEL: Record<Brand, string> = {
  epson: "Epson",
  canon: "Canon",
  hp: "HP",
};

export type Product = {
  model: string;
  category: Category;
  note: string;
};

export const PRODUCTS: Product[] = [
  { model: "DCP-T220", category: "inktank", note: "Print, scan, copy · USB" },
  { model: "DCP-T230", category: "inktank", note: "Print, scan, copy · USB" },
  { model: "DCP-T420W", category: "inktank", note: "Wi-Fi · print, scan, copy" },
  { model: "DCP-T426W", category: "inktank", note: "Wi-Fi · print, scan, copy" },
  { model: "DCP-T430W", category: "inktank", note: "Wi-Fi · print, scan, copy" },
  { model: "DCP-T520W", category: "inktank", note: "Wi-Fi · print, scan, copy" },
  { model: "DCP-T720DW", category: "inktank", note: "Wi-Fi · dupleks · ADF" },
  { model: "DCP-T730DW", category: "inktank", note: "Wi-Fi · dupleks · ADF" },
  { model: "DCP-T820DW", category: "inktank", note: "Wi-Fi · dupleks · cepat" },
  { model: "DCP-T830DW", category: "inktank", note: "Wi-Fi · LAN · dupleks · ADF" },
  { model: "MFC-T920DW", category: "inktank", note: "Wi-Fi · fax · dupleks" },
  { model: "MFC-T930DW", category: "inktank", note: "Wi-Fi · LAN · fax · dupleks" },
  { model: "HL-T4000DW", category: "inktank", note: "Cetak saja · Wi-Fi · dupleks" },
  { model: "MFC-T4500DW", category: "inktank", note: "A3 · fax · Wi-Fi · dupleks" },

  { model: "HL-B2180DW", category: "laser", note: "Mono · cetak · Wi-Fi · 34 ppm" },
  { model: "HL-B2080DW", category: "laser", note: "Mono · cetak · Wi-Fi" },
  { model: "HL-L2360DN", category: "laser", note: "Mono · cetak · LAN · 30 ppm" },
  { model: "DCP-B7535DW", category: "laser", note: "Mono · scan, copy · Wi-Fi · ADF" },
  { model: "DCP-B7640DW", category: "laser", note: "Mono · scan, copy · Wi-Fi · ADF" },
  { model: "MFC-B7715DW", category: "laser", note: "Mono · multifungsi · Wi-Fi" },
  { model: "MFC-B7810DW", category: "laser", note: "Mono · fax · Wi-Fi · ADF" },
  { model: "HL-L5210DN", category: "laser", note: "Mono · cetak · LAN · 48 ppm" },
  { model: "MFC-L5915DW", category: "laser", note: "Mono · fax · 50 ppm" },
  { model: "MFC-L6900DW", category: "laser", note: "Mono · volume tinggi · 50 ppm" },
  { model: "HL-L3240CDW", category: "laser", note: "Warna · cetak · Wi-Fi" },
  { model: "HL-L3280CDW", category: "laser", note: "Warna · cetak · Wi-Fi" },
  { model: "DCP-L3560CDW", category: "laser", note: "Warna · scan, copy · Wi-Fi" },
  { model: "MFC-L3760CDW", category: "laser", note: "Warna · fax · Wi-Fi" },
  { model: "MFC-L8340CDW", category: "laser", note: "Warna · fax · 30 ppm" },

  { model: "DS-640", category: "scanner", note: "Portable · ringkas" },
  { model: "ADS-1200", category: "scanner", note: "Meja · USB" },
  { model: "ADS-1300", category: "scanner", note: "Portable · USB-C" },
  { model: "ADS-1700W", category: "scanner", note: "Kompak · Wi-Fi" },
  { model: "ADS-1350W", category: "scanner", note: "Portable · Wi-Fi · dupleks" },
  { model: "ADS-1800W", category: "scanner", note: "Portable · layar · Wi-Fi" },
  { model: "ADS-3100", category: "scanner", note: "Meja" },
  { model: "ADS-3300W", category: "scanner", note: "Meja · Wi-Fi" },
  { model: "ADS-4300N", category: "scanner", note: "Meja · LAN · 40 ppm" },
  { model: "ADS-4700W", category: "scanner", note: "Meja · Wi-Fi" },
  { model: "ADS-4900W", category: "scanner", note: "Meja · volume tinggi · Wi-Fi" },
];

export function storeById(id: StoreId) {
  return STORES.find((store) => store.id === id) ?? STORES[0];
}
