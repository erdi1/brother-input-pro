import { BRAND_LABEL, CATEGORY_LABEL, STORES } from "@/lib/catalog";
import type { Brand, Category, Period, RivalSale, Sale, StoreId } from "@/lib/types";

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export function toISO(dt: Date): string {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayISO(): string {
  return toISO(new Date());
}

export function shiftDate(anchor: string, mode: Period, dir: -1 | 1): string {
  const [y, m, d] = anchor.split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  if (mode === "day") dt.setDate(dt.getDate() + dir);
  else if (mode === "month") dt.setMonth(dt.getMonth() + dir);
  else dt.setFullYear(dt.getFullYear() + dir);
  return toISO(dt);
}

export function periodLabel(anchor: string, mode: Period): string {
  const [y, m, d] = anchor.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  if (mode === "year") return String(y);
  if (mode === "month") return `${MONTHS[m - 1]} ${y}`;
  return `${DAYS[dt.getDay()]}, ${d} ${MONTHS_SHORT[m - 1]} ${y}`;
}

export function shortDate(anchor: string): string {
  const [, m, d] = anchor.split("-").map(Number);
  return `${d} ${MONTHS_SHORT[(m || 1) - 1]}`;
}

export function samePeriod(a: string, b: string, mode: Period): boolean {
  if (mode === "day") return a === b;
  if (mode === "month") return a.slice(0, 7) === b.slice(0, 7);
  return a.slice(0, 4) === b.slice(0, 4);
}

export function inPeriod(date: string, mode: Period, anchor: string): boolean {
  return samePeriod(date, anchor, mode);
}

export function scopeItems<T extends { storeId: StoreId }>(items: T[], storeId: StoreId, both: boolean): T[] {
  if (both) return items;
  return items.filter((item) => item.storeId === storeId);
}

export function sumQty(items: { qty: number }[]): number {
  let n = 0;
  for (const item of items) n += item.qty;
  return n;
}

export function categoryTotals(sales: Sale[]): Record<Category, number> {
  const totals: Record<Category, number> = { inktank: 0, scanner: 0, laser: 0 };
  for (const sale of sales) totals[sale.category] += sale.qty;
  return totals;
}

export type ModelRow = {
  model: string;
  category: Category;
  qty: number;
  njk: number;
  info: number;
};

export function modelRows(sales: Sale[]): ModelRow[] {
  const map = new Map<string, ModelRow>();
  for (const sale of sales) {
    const key = `${sale.category}|${sale.model}`;
    let row = map.get(key);
    if (!row) {
      row = { model: sale.model, category: sale.category, qty: 0, njk: 0, info: 0 };
      map.set(key, row);
    }
    row.qty += sale.qty;
    row[sale.storeId] += sale.qty;
  }
  return [...map.values()].sort((a, b) => b.qty - a.qty || a.model.localeCompare(b.model, "id"));
}

export function timeline(sales: Sale[], mode: Period, anchor: string): { label: string; qty: number }[] {
  if (mode === "year") {
    const counts = Array.from({ length: 12 }, () => 0);
    const year = anchor.slice(0, 4);
    for (const sale of sales) {
      if (!sale.date.startsWith(year)) continue;
      const index = Number(sale.date.slice(5, 7)) - 1;
      if (index >= 0 && index < 12) counts[index] += sale.qty;
    }
    return MONTHS_SHORT.map((label, index) => ({ label, qty: counts[index] ?? 0 }));
  }
  if (mode === "month") {
    const [y, m] = anchor.split("-").map(Number);
    const last = new Date(y, m, 0).getDate();
    const counts = Array.from({ length: last }, () => 0);
    const prefix = anchor.slice(0, 7);
    for (const sale of sales) {
      if (!sale.date.startsWith(prefix)) continue;
      const index = Number(sale.date.slice(8, 10)) - 1;
      if (index >= 0 && index < last) counts[index] += sale.qty;
    }
    return counts.map((qty, index) => ({ label: String(index + 1), qty }));
  }
  return [];
}

export type BrandBucket = Record<Category, number> & { total: number };

export function brandMatrix(rivals: RivalSale[]): Record<Brand, BrandBucket> {
  const blank = (): BrandBucket => ({ inktank: 0, scanner: 0, laser: 0, total: 0 });
  const matrix: Record<Brand, BrandBucket> = { epson: blank(), canon: blank(), hp: blank() };
  for (const rival of rivals) {
    matrix[rival.brand][rival.category] += rival.qty;
    matrix[rival.brand].total += rival.qty;
  }
  return matrix;
}

export function clampQty(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.max(1, Math.min(999, Math.round(value)));
}

export function buildRingkasan(input: {
  storeLabel: string;
  period: string;
  sales: Sale[];
  rivals: RivalSale[];
  mode: Period;
  anchor: string;
}): string | null {
  const brother = sumQty(input.sales);
  const rivalQty = sumQty(input.rivals);
  if (brother + rivalQty === 0) return null;

  const cats = categoryTotals(input.sales);
  const lines: string[] = [
    `Toko: ${input.storeLabel}`,
    `Periode: ${input.period}`,
    "",
    "Brother",
    `Total: ${brother} pcs`,
    `Ink tank: ${cats.inktank}`,
    `Scanner: ${cats.scanner}`,
    `Laser: ${cats.laser}`,
  ];

  const rows = modelRows(input.sales).slice(0, 15);
  if (rows.length) {
    lines.push("Per tipe:");
    for (const row of rows) {
      lines.push(`- ${row.model} (${CATEGORY_LABEL[row.category]}): ${row.qty}`);
    }
  }

  if (input.mode !== "day") {
    const points = timeline(input.sales, input.mode, input.anchor).filter((point) => point.qty > 0);
    if (points.length) {
      lines.push(input.mode === "month" ? "Hari yang ada penjualan:" : "Bulan yang ada penjualan:");
      lines.push(points.map((point) => `${point.label}:${point.qty}`).join(", "));
    }
  }

  lines.push("", "Saingan");
  const matrix = brandMatrix(input.rivals);
  for (const brand of ["epson", "canon", "hp"] as const) {
    const bucket = matrix[brand];
    lines.push(
      `${BRAND_LABEL[brand]}: ${bucket.total} (Ink tank ${bucket.inktank}, Scanner ${bucket.scanner}, Laser ${bucket.laser})`,
    );
  }
  const named = new Map<string, number>();
  for (const rival of input.rivals) {
    if (!rival.model.trim()) continue;
    const key = `${BRAND_LABEL[rival.brand]} ${rival.model.trim()} (${CATEGORY_LABEL[rival.category]})`;
    named.set(key, (named.get(key) ?? 0) + rival.qty);
  }
  const namedRows = [...named.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
  if (namedRows.length) {
    lines.push("Tipe saingan yang disebut:");
    for (const [name, qty] of namedRows) lines.push(`- ${name}: ${qty}`);
  }

  const byStore = STORES.map((store) => {
    const qty = input.sales.filter((sale) => sale.storeId === store.id).reduce((sum, sale) => sum + sale.qty, 0);
    return `${store.short}: ${qty}`;
  });
  lines.push("", `Per toko Brother: ${byStore.join(", ")}`);
  return lines.join("\n");
}
