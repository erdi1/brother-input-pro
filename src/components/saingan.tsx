import { lazy, Suspense, useMemo, useState } from "react";
import { toast } from "sonner";
import { BRAND_LABEL, BRANDS, CATEGORIES, CATEGORY_LABEL } from "@/lib/catalog";
import { useSales } from "@/lib/sales-store";
import { brandMatrix, categoryTotals, inPeriod, scopeItems, shortDate, sumQty } from "@/lib/stats";
import type { Brand, Category, Period } from "@/lib/types";
import { DateBar, fieldClass, MiniQty, PrimaryButton, QtyStepper, Segment } from "@/components/ui";

const QtyBars = lazy(() => import("@/components/bars").then((mod) => ({ default: mod.QtyBars })));

const MIX = [
  { key: "brother", label: "Brother", className: "bg-accent" },
  { key: "epson", label: "Epson", className: "bg-ink" },
  { key: "canon", label: "Canon", className: "bg-muted" },
  { key: "hp", label: "HP", className: "bg-subtle" },
] as const;

export function Saingan({ today, visible }: { today: string | null; visible: boolean }) {
  const storeId = useSales((state) => state.storeId);
  const sales = useSales((state) => state.sales);
  const rivals = useSales((state) => state.rivals);
  const addRival = useSales((state) => state.addRival);
  const setRivalQty = useSales((state) => state.setRivalQty);
  const removeRival = useSales((state) => state.removeRival);

  const [mode, setMode] = useState<Extract<Period, "day" | "month">>("day");
  const [anchor, setAnchor] = useState<string | null>(null);
  const [brand, setBrand] = useState<Brand | null>(null);
  const [category, setCategory] = useState<Category>("inktank");
  const [model, setModel] = useState("");
  const [qty, setQty] = useState(1);
  const [entryDate, setEntryDate] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);
  const active = anchor ?? today;
  const writeDate = mode === "day" ? active : (entryDate ?? today);

  const periodSales = useMemo(() => {
    if (!active) return [];
    return sales.filter((sale) => sale.storeId === storeId && inPeriod(sale.date, mode, active));
  }, [sales, storeId, active, mode]);

  const periodRivals = useMemo(() => {
    if (!active) return [];
    return scopeItems(rivals, storeId, false)
      .filter((rival) => inPeriod(rival.date, mode, active))
      .sort((a, b) => b.date.localeCompare(a.date) || b.at - a.at);
  }, [rivals, storeId, active, mode]);

  const brother = categoryTotals(periodSales);
  const brotherTotal = sumQty(periodSales);
  const matrix = brandMatrix(periodRivals);
  const rivalTotal = matrix.epson.total + matrix.canon.total + matrix.hp.total;
  const chart = [
    { label: "Brother", qty: brotherTotal },
    { label: "Epson", qty: matrix.epson.total },
    { label: "Canon", qty: matrix.canon.total },
    { label: "HP", qty: matrix.hp.total },
  ];
  const mix = [
    { ...MIX[0], value: brotherTotal },
    { ...MIX[1], value: matrix.epson.total },
    { ...MIX[2], value: matrix.canon.total },
    { ...MIX[3], value: matrix.hp.total },
  ];
  const mixTotal = brotherTotal + rivalTotal;

  function save() {
    if (!writeDate || !brand) return;
    const note = model.trim().replace(/\s+/g, " ");
    const name = note ? `${BRAND_LABEL[brand]} ${note}` : BRAND_LABEL[brand];
    const result = addRival({
      storeId,
      date: writeDate,
      brand,
      category,
      model: note,
      qty,
    });
    toast(result.merged ? `${name} jadi ${result.qty} pcs` : `${name} tercatat, ${qty} pcs`);
    setQty(1);
    setModel("");
  }

  return (
    <div className="space-y-4">
      <Segment
        label="Periode saingan"
        value={mode}
        onChange={setMode}
        options={[
          { id: "day", label: "Hari" },
          { id: "month", label: "Bulan" },
        ]}
      />
      {active && today ? (
        <DateBar mode={mode} value={active} today={today} onChange={setAnchor} />
      ) : (
        <div className="h-11 rounded-md bg-surface" />
      )}

      <section className="space-y-3 rounded-xl bg-surface p-4">
        <h2 className="text-sm font-semibold">Catat yang laku di saingan</h2>
        <Segment label="Merek" value={brand} onChange={setBrand} options={BRANDS} />
        <Segment label="Kategori saingan" value={category} onChange={setCategory} options={CATEGORIES} />
        <input
          value={model}
          onChange={(event) => setModel(event.target.value)}
          placeholder="Tipe, opsional. Contoh L3250"
          aria-label="Tipe saingan"
          maxLength={48}
          className={fieldClass}
        />
        {mode === "month" ? (
          <label className="block space-y-1">
            <span className="text-xs font-medium text-muted">Tanggal laku</span>
            <input
              type="date"
              value={writeDate ?? ""}
              onChange={(event) => {
                if (event.target.value) setEntryDate(event.target.value);
              }}
              className={fieldClass}
            />
          </label>
        ) : null}
        <QtyStepper value={qty} onChange={setQty} />
        <PrimaryButton disabled={!brand || !writeDate} onClick={save}>
          Catat saingan
        </PrimaryButton>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold">Bandingan pcs</h2>
        {mixTotal === 0 ? (
          <p className="text-sm text-muted">Belum ada angka Brother maupun saingan pada periode ini.</p>
        ) : (
          <>
            <div className="flex h-3 overflow-hidden rounded-sm bg-raised">
              {mix.map((part) =>
                part.value > 0 ? (
                  <div key={part.key} className={part.className} style={{ width: `${(part.value / mixTotal) * 100}%` }} />
                ) : null,
              )}
            </div>
            <ul className="space-y-1">
              {mix.map((part) => (
                <li key={part.key} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <span className={`size-2 rounded-sm ${part.className}`} />
                    {part.label}
                  </span>
                  <span className="tabular-nums">
                    {part.value}
                    {mixTotal ? ` · ${Math.round((part.value / mixTotal) * 100)}%` : ""}
                  </span>
                </li>
              ))}
            </ul>
            {visible && mixTotal > 0 ? (
              <Suspense fallback={<div className="h-48 rounded-xl bg-raised" />}>
                <QtyBars data={chart} varied />
              </Suspense>
            ) : null}
            <div className="overflow-hidden rounded-xl bg-surface">
              <div className="grid grid-cols-4 gap-2 border-b border-line px-4 py-2 text-xs text-subtle">
                <span>Merek</span>
                <span className="text-right">Tank</span>
                <span className="text-right">Scan</span>
                <span className="text-right">Laser</span>
              </div>
              <Row name="Brother" tank={brother.inktank} scan={brother.scanner} laser={brother.laser} strong />
              <Row name="Epson" tank={matrix.epson.inktank} scan={matrix.epson.scanner} laser={matrix.epson.laser} />
              <Row name="Canon" tank={matrix.canon.inktank} scan={matrix.canon.scanner} laser={matrix.canon.laser} />
              <Row name="HP" tank={matrix.hp.inktank} scan={matrix.hp.scanner} laser={matrix.hp.laser} />
            </div>
          </>
        )}
      </section>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold">Catatan saingan</h2>
        {periodRivals.length === 0 ? (
          <p className="text-sm text-muted">Belum ada catatan Epson, Canon, atau HP pada periode ini.</p>
        ) : (
          <ul className="overflow-hidden rounded-xl bg-surface">
            {periodRivals.map((rival) => {
              const title = rival.model
                ? `${BRAND_LABEL[rival.brand]} ${rival.model}`
                : BRAND_LABEL[rival.brand];
              return (
                <li key={rival.id} className="border-b border-line px-4 py-2 last:border-b-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{title}</p>
                      <p className="text-xs text-subtle">
                        {CATEGORY_LABEL[rival.category]}
                        {mode === "month" ? ` · ${shortDate(rival.date)}` : ""}
                      </p>
                    </div>
                    {pendingDelete === rival.id ? null : (
                      <MiniQty value={rival.qty} onChange={(next) => setRivalQty(rival.id, next)} />
                    )}
                  </div>
                  {pendingDelete === rival.id ? (
                    <div className="flex justify-end gap-2">
                      <button type="button" className="h-11 px-3 text-sm text-muted" onClick={() => setPendingDelete(null)}>
                        Batal
                      </button>
                      <button
                        type="button"
                        className="h-11 px-3 text-sm font-semibold"
                        onClick={() => {
                          removeRival(rival.id);
                          setPendingDelete(null);
                          toast("Catatan saingan dihapus");
                        }}
                      >
                        Hapus
                      </button>
                    </div>
                  ) : (
                    <div className="flex justify-end">
                      <button type="button" className="h-11 text-sm text-subtle" onClick={() => setPendingDelete(rival.id)}>
                        Hapus
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

function Row({
  name,
  tank,
  scan,
  laser,
  strong = false,
}: {
  name: string;
  tank: number;
  scan: number;
  laser: number;
  strong?: boolean;
}) {
  return (
    <div className={strong ? "grid grid-cols-4 gap-2 border-b border-line px-4 py-3 text-sm font-semibold" : "grid grid-cols-4 gap-2 border-b border-line px-4 py-3 text-sm last:border-b-0"}>
      <span>{name}</span>
      <span className="text-right tabular-nums">{tank}</span>
      <span className="text-right tabular-nums">{scan}</span>
      <span className="text-right tabular-nums">{laser}</span>
    </div>
  );
}
