import { lazy, Suspense, useMemo, useState } from "react";
import { toast } from "sonner";
import { CATEGORIES, CATEGORY_LABEL, storeById } from "@/lib/catalog";
import { exportRecap } from "@/lib/pdf";
import { useSales } from "@/lib/sales-store";
import {
  categoryTotals,
  inPeriod,
  modelRows,
  periodLabel,
  scopeItems,
  sumQty,
  timeline,
} from "@/lib/stats";
import type { Period } from "@/lib/types";
import { DateBar, PrimaryButton, Segment } from "@/components/ui";

const QtyBars = lazy(() => import("@/components/bars").then((mod) => ({ default: mod.QtyBars })));

const PERIODS: { id: Period; label: string }[] = [
  { id: "day", label: "Hari" },
  { id: "month", label: "Bulan" },
  { id: "year", label: "Tahun" },
];

export function Rekap({ today }: { today: string | null }) {
  const storeId = useSales((state) => state.storeId);
  const sales = useSales((state) => state.sales);
  const rivals = useSales((state) => state.rivals);
  const [mode, setMode] = useState<Period>("day");
  const [anchor, setAnchor] = useState<string | null>(null);
  const [both, setBoth] = useState(false);
  const [busy, setBusy] = useState(false);
  const active = anchor ?? today;

  const periodSales = useMemo(() => {
    if (!active) return [];
    return scopeItems(sales, storeId, both).filter((sale) => inPeriod(sale.date, mode, active));
  }, [sales, storeId, both, active, mode]);

  const periodRivals = useMemo(() => {
    if (!active) return [];
    return scopeItems(rivals, storeId, both).filter((rival) => inPeriod(rival.date, mode, active));
  }, [rivals, storeId, both, active, mode]);

  const totals = categoryTotals(periodSales);
  const total = sumQty(periodSales);
  const rows = modelRows(periodSales);
  const series = active ? timeline(periodSales, mode, active) : [];
  const showChart = mode !== "day" && series.some((point) => point.qty > 0);
  const store = storeById(storeId);

  async function download() {
    if (!active || busy || total === 0) return;
    setBusy(true);
    try {
      const outcome = await exportRecap({
        storeLabel: both ? "Nusantara Jaya Komputer dan Info Komputer" : store.name,
        period: periodLabel(active, mode),
        sales: periodSales,
        rivals: periodRivals,
      });
      if (outcome === "downloaded") toast("PDF terunduh");
    } catch {
      toast("PDF gagal dibuat");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <Segment label="Periode rekap" value={mode} onChange={setMode} options={PERIODS} />
      {active && today ? (
        <DateBar mode={mode} value={active} today={today} onChange={setAnchor} />
      ) : (
        <div className="h-11 rounded-md bg-surface" />
      )}
      <Segment
        label="Cakupan toko"
        value={both ? "both" : "one"}
        onChange={(value) => setBoth(value === "both")}
        options={[
          { id: "one", label: "Toko ini" },
          { id: "both", label: "Kedua toko" },
        ]}
      />

      <div>
        <p className="text-5xl font-semibold tracking-tight tabular-nums">{total}</p>
        <p className="text-sm text-muted">
          pcs · {active ? periodLabel(active, mode) : "Memuat"} · {both ? "kedua toko" : store.short}
        </p>
      </div>

      <div className="overflow-hidden rounded-xl bg-surface">
        {CATEGORIES.map((category) => (
          <div key={category.id} className="flex items-center justify-between border-b border-line px-4 py-3 last:border-b-0">
            <span className="text-sm">{category.label}</span>
            <span className="text-lg font-semibold tabular-nums">{totals[category.id]} pcs</span>
          </div>
        ))}
      </div>

      {both && total > 0 ? (
        <p className="text-sm tabular-nums text-subtle">
          Nusantara Jaya {periodSales.filter((sale) => sale.storeId === "njk").reduce((sum, sale) => sum + sale.qty, 0)}
          {" · "}
          Info Komputer {periodSales.filter((sale) => sale.storeId === "info").reduce((sum, sale) => sum + sale.qty, 0)}
        </p>
      ) : null}

      {rows[0] ? (
        <p className="text-sm text-muted">
          Paling laris <span className="font-semibold text-foreground">{rows[0].model}</span>
          <span className="tabular-nums"> · {rows[0].qty} pcs</span>
        </p>
      ) : (
        <p className="text-sm text-muted">Belum ada penjualan pada periode ini.</p>
      )}

      {showChart ? (
        <section className="space-y-2">
          <h2 className="text-sm font-semibold">{mode === "month" ? "Pcs per tanggal" : "Pcs per bulan"}</h2>
          <Suspense fallback={<div className="h-48 rounded-xl bg-surface" />}>
            <QtyBars data={series} />
          </Suspense>
        </section>
      ) : null}

      {rows.length > 0 ? (
        <ul className="overflow-hidden rounded-xl bg-surface">
          {rows.map((row) => (
            <li key={`${row.category}-${row.model}`} className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 last:border-b-0">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{row.model}</p>
                <p className="text-xs text-subtle">
                  {CATEGORY_LABEL[row.category]}
                  {both && row.njk ? ` · Nusantara ${row.njk}` : ""}
                  {both && row.info ? ` · Info ${row.info}` : ""}
                </p>
              </div>
              <p className="text-sm font-semibold tabular-nums">{row.qty}</p>
            </li>
          ))}
        </ul>
      ) : null}

      <PrimaryButton disabled={total === 0 || busy || !active} onClick={() => void download()}>
        {busy ? "Menyiapkan PDF…" : "Unduh PDF"}
      </PrimaryButton>
      <p className="text-xs text-subtle">
        PDF memuat total ink tank, scanner, dan laser. Di iPhone, tombol ini juga bisa membuka lembar berbagi.
      </p>
    </div>
  );
}
