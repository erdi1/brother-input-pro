import { BRAND_LABEL, CATEGORY_LABEL, STORES } from "@/lib/catalog";
import { brandMatrix, categoryTotals, modelRows, sumQty } from "@/lib/stats";
import type { Category, RivalSale, Sale } from "@/lib/types";

const CATS: Category[] = ["inktank", "scanner", "laser"];

export function writeAnalisis(input: {
  storeLabel: string;
  period: string;
  sales: Sale[];
  rivals: RivalSale[];
  both: boolean;
}): string {
  const brother = sumQty(input.sales);
  const rivalTotal = sumQty(input.rivals);
  const cats = categoryTotals(input.sales);
  const matrix = brandMatrix(input.rivals);
  const rows = modelRows(input.sales);
  const top = rows[0];
  const lines: string[] = ["## Ringkasan"];

  lines.push(
    `Di ${input.storeLabel}, periode ${input.period}, Brother laku **${brother} pcs**. Saingan yang dicatat **${rivalTotal} pcs**.`,
  );
  const mix = CATS.filter((id) => cats[id] > 0).map((id) => `${CATEGORY_LABEL[id]} ${cats[id]}`);
  if (mix.length) lines.push(`Brother terdiri dari ${mix.join(", ")}.`);
  if (brother > rivalTotal) {
    lines.push(`Brother unggul **${brother - rivalTotal} pcs** dari catatan saingan.`);
  } else if (rivalTotal > brother) {
    lines.push(`Catatan saingan lebih tinggi **${rivalTotal - brother} pcs**. Ini angka lantai, bukan laporan pabrik.`);
  } else if (brother > 0) {
    lines.push("Jumlah Brother dan saingan yang dicatat sama.");
  }

  lines.push("", "## Yang laris");
  if (!top) {
    lines.push("Belum ada penjualan Brother pada periode ini.");
  } else {
    const shown = rows.slice(0, 3);
    lines.push(
      `${shown
        .map((row, index) =>
          `${index === 0 ? "Paling laris" : "Berikutnya"} **${row.model}** (${CATEGORY_LABEL[row.category]}) **${row.qty} pcs**`,
        )
        .join(". ")}.`,
    );
    const lead = CATS.reduce((best, id) => (cats[id] > cats[best] ? id : best));
    if (cats[lead] > 0) lines.push(`Kategori yang paling mengangkat angka adalah **${CATEGORY_LABEL[lead]}**.`);
  }

  lines.push("", "## Saingan");
  if (rivalTotal === 0) {
    lines.push("Catatan Epson, Canon, dan HP belum ada pada periode ini.");
  } else {
    const ranked = (["epson", "canon", "hp"] as const)
      .map((id) => ({ id, total: matrix[id].total, inktank: matrix[id].inktank, scanner: matrix[id].scanner, laser: matrix[id].laser }))
      .filter((row) => row.total > 0)
      .sort((a, b) => b.total - a.total);
    lines.push(`${ranked.map((row) => `**${BRAND_LABEL[row.id]}** ${row.total} pcs`).join(", ")}.`);
    const gaps = CATS.flatMap((cat) => {
      const rivalCat = ranked.reduce((sum, row) => sum + row[cat], 0);
      return rivalCat > cats[cat] ? [`${CATEGORY_LABEL[cat]} saingan ${rivalCat} pcs, Brother ${cats[cat]}`] : [];
    });
    if (gaps.length) lines.push(`Yang ketat: ${gaps.join("; ")}.`);
  }

  lines.push("", "## Saran jaga toko");
  const tips: string[] = [];
  if (top && top.qty > 0) tips.push(`Jangan kosongkan **${top.model}**. Itu yang paling sering keluar.`);
  const quiet = CATS.filter((id) => cats[id] === 0);
  if (brother > 0 && quiet.length) {
    tips.push(`${quiet.map((id) => CATEGORY_LABEL[id]).join(" dan ")} belum laku. Cek apakah unitnya kelihatan dari depan.`);
  }
  if (rivalTotal === 0) {
    tips.push("Catat Epson, Canon, dan HP yang laku, biar bandingannya tidak cuma perasaan.");
  } else {
    const leader = (["epson", "canon", "hp"] as const).reduce((best, id) =>
      matrix[id].total > matrix[best].total ? id : best,
    );
    tips.push(
      `Saingan yang paling sering disebut adalah **${BRAND_LABEL[leader]}**. Kalau pembeli membandingkan, tanya soal harga, tinta, atau garansi.`,
    );
  }
  if (input.both) {
    const byStore = STORES.map((store) => ({
      name: store.short,
      qty: input.sales.filter((sale) => sale.storeId === store.id).reduce((sum, sale) => sum + sale.qty, 0),
    })).sort((a, b) => b.qty - a.qty);
    const busy = byStore[0];
    const slow = byStore[1];
    if (busy && slow && busy.qty > slow.qty) {
      tips.push(`**${busy.name}** lebih ramai (${busy.qty} pcs) daripada **${slow.name}** (${slow.qty} pcs).`);
    }
  }
  if (!tips.length) tips.push("Tambah catatan beberapa hari lagi. Angkanya masih terlalu tipis untuk pola.");
  for (const tip of tips.slice(0, 3)) lines.push(`- ${tip}`);

  return lines.join("\n");
}
