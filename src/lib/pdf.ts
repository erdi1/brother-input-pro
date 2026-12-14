import { BRANDS, BRAND_LABEL, CATEGORY_LABEL, STORES } from "@/lib/catalog";
import { brandMatrix, categoryTotals, modelRows, periodLabel, sumQty, todayISO } from "@/lib/stats";
import type { RivalSale, Sale } from "@/lib/types";

function pdfSafe(value: string): string {
  const clean = value.replace(/[^\x20-\x7E]/g, "").trim();
  return clean || "-";
}

function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

type Doc = import("jspdf").jsPDF;

function need(doc: Doc, y: number, height: number): number {
  if (y + height <= 280) return y;
  doc.addPage();
  return 18;
}

export async function exportRecap(input: {
  storeLabel: string;
  period: string;
  sales: Sale[];
  rivals: RivalSale[];
}): Promise<"shared" | "downloaded" | "aborted"> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const totals = categoryTotals(input.sales);
  const total = sumQty(input.sales);
  const rows = modelRows(input.sales);

  doc.setTextColor(22, 24, 28);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("LAKU", 16, 16);
  doc.setFontSize(18);
  doc.text("Rekap penjualan Brother", 16, 24);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(70, 74, 82);
  doc.text(pdfSafe(input.storeLabel), 16, 32);
  doc.text(pdfSafe(input.period), 16, 38);
  doc.text(`Dibuat ${pdfSafe(periodLabel(todayISO(), "day"))}`, 16, 44);

  doc.setTextColor(22, 24, 28);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.text(String(total), 16, 60);
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text("pcs", 16 + doc.getTextWidth(String(total)) + 2, 60);

  doc.setFillColor(244, 245, 247);
  doc.roundedRect(16, 66, 178, 28, 2, 2, "F");
  const cats: [string, number][] = [
    ["Ink tank", totals.inktank],
    ["Scanner", totals.scanner],
    ["Laser", totals.laser],
  ];
  cats.forEach((cat, index) => {
    const x = 22 + index * 58;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(70, 74, 82);
    doc.text(cat[0], x, 77);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(22, 24, 28);
    doc.text(`${cat[1]} pcs`, x, 86);
  });

  const storeParts = STORES.map((store) => ({
    name: store.name,
    qty: input.sales.filter((sale) => sale.storeId === store.id).reduce((sum, sale) => sum + sale.qty, 0),
  })).filter((part) => part.qty > 0);

  let y = 104;
  if (storeParts.length > 1) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(70, 74, 82);
    for (const part of storeParts) {
      doc.text(pdfSafe(part.name), 16, y);
      doc.text(`${part.qty} pcs`, 194, y, { align: "right" });
      y += 6;
    }
    y += 4;
  }

  y = need(doc, y, 12);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(22, 24, 28);
  doc.text("Tipe", 16, y);
  doc.text("Kategori", 118, y);
  doc.text("Pcs", 194, y, { align: "right" });
  y += 2;
  doc.setDrawColor(210, 214, 220);
  doc.setLineWidth(0.2);
  doc.line(16, y, 194, y);
  y += 6;
  doc.setFont("helvetica", "normal");

  if (!rows.length) {
    doc.setTextColor(70, 74, 82);
    doc.text("Belum ada penjualan pada periode ini.", 16, y);
    y += 8;
  }

  for (const row of rows) {
    const raw = doc.splitTextToSize(pdfSafe(row.model), 96);
    const lines = Array.isArray(raw) ? raw : [raw];
    const height = Math.max(6, lines.length * 4.5);
    y = need(doc, y, height + 1);
    doc.setTextColor(22, 24, 28);
    doc.text(lines, 16, y);
    doc.setTextColor(70, 74, 82);
    doc.text(CATEGORY_LABEL[row.category], 118, y);
    doc.setTextColor(22, 24, 28);
    doc.text(String(row.qty), 194, y, { align: "right" });
    y += height;
  }

  const matrix = brandMatrix(input.rivals);
  const rivalTotal = BRANDS.reduce((sum, brand) => sum + matrix[brand.id].total, 0);
  if (rivalTotal > 0) {
    y = need(doc, y + 4, 28);
    y += 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(22, 24, 28);
    doc.text("Saingan pada periode yang sama", 16, y);
    y += 8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    for (const brand of BRANDS) {
      y = need(doc, y, 6);
      const bucket = matrix[brand.id];
      doc.text(
        `${BRAND_LABEL[brand.id]}: ${bucket.total} pcs  (Ink tank ${bucket.inktank}, Scanner ${bucket.scanner}, Laser ${bucket.laser})`,
        16,
        y,
      );
      y += 6;
    }
  }

  const pageCount = doc.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(130, 134, 142);
    doc.text("Input Brother · catatan promotor. Bukan laporan resmi pabrik.", 16, 290);
    doc.text(String(page), 194, 290, { align: "right" });
  }

  const filename = `rekap-brother-${slug(input.period)}-${slug(input.storeLabel)}.pdf`;
  const blob = doc.output("blob");
  const file = new File([blob], filename, { type: "application/pdf" });
  if (typeof navigator !== "undefined" && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: "Rekap penjualan Brother" });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "aborted";
    }
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return "downloaded";
}
