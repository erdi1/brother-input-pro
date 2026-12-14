import { useMemo, useState } from "react";
import { toast } from "sonner";
import { CATEGORIES, CATEGORY_LABEL, PRODUCTS } from "@/lib/catalog";
import { useSales } from "@/lib/sales-store";
import type { Category } from "@/lib/types";
import { DateBar, fieldClass, MiniQty, PrimaryButton, QtyStepper, Segment } from "@/components/ui";

export function Catat({ today }: { today: string | null }) {
  const storeId = useSales((state) => state.storeId);
  const sales = useSales((state) => state.sales);
  const addSale = useSales((state) => state.addSale);
  const setSaleQty = useSales((state) => state.setSaleQty);
  const removeSale = useSales((state) => state.removeSale);

  const [date, setDate] = useState<string | null>(null);
  const [category, setCategory] = useState<Category>("inktank");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [custom, setCustom] = useState(false);
  const [customText, setCustomText] = useState("");
  const [qty, setQty] = useState(1);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  const activeDate = date ?? today;

  const products = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (!needle) return product.category === category;
      return product.model.toLowerCase().includes(needle) || product.note.toLowerCase().includes(needle);
    });
  }, [category, query]);

  const daySales = useMemo(() => {
    if (!activeDate) return [];
    return sales
      .filter((sale) => sale.storeId === storeId && sale.date === activeDate)
      .sort((a, b) => b.at - a.at);
  }, [sales, storeId, activeDate]);

  const dayQty = daySales.reduce((sum, sale) => sum + sale.qty, 0);
  const modelName = custom ? customText.trim().replace(/\s+/g, " ") : (selected ?? "");
  const canSave = Boolean(activeDate) && modelName.length >= 2 && qty >= 1;

  function save() {
    if (!activeDate || !canSave) return;
    const result = addSale({
      storeId,
      date: activeDate,
      category,
      model: modelName,
      qty,
    });
    toast(result.merged ? `${result.model} jadi ${result.qty} pcs` : `${result.model} tercatat, ${qty} pcs`);
    setQty(1);
    setSelected(null);
    setCustom(false);
    setCustomText("");
  }

  return (
    <div className="space-y-4">
      {activeDate && today ? (
        <DateBar mode="day" value={activeDate} today={today} onChange={setDate} />
      ) : (
        <div className="h-11 rounded-md bg-surface" />
      )}

      <Segment label="Kategori" value={category} onChange={(next) => {
        setCategory(next);
        setSelected(null);
        setCustom(false);
      }} options={CATEGORIES} />

      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Cari tipe, contoh T730 atau ADS"
        aria-label="Cari tipe"
        className={fieldClass}
      />

      <div className="max-h-60 overflow-y-auto rounded-lg bg-surface p-1">
        {products.length === 0 ? (
          <p className="px-3 py-4 text-sm text-muted">Tidak ada tipe dengan kata itu.</p>
        ) : (
          products.map((product) => {
            const on = !custom && selected === product.model;
            return (
              <button
                key={product.model}
                type="button"
                onClick={() => {
                  setCategory(product.category);
                  setSelected(product.model);
                  setCustom(false);
                }}
                className={
                  on
                    ? "flex min-h-11 w-full items-center justify-between gap-3 rounded-md bg-accent px-3 py-2 text-left text-accent-foreground"
                    : "flex min-h-11 w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left"
                }
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{product.model}</span>
                  <span className={on ? "block truncate text-xs text-accent-foreground/70" : "block truncate text-xs text-subtle"}>
                    {query.trim() ? `${CATEGORY_LABEL[product.category]} · ${product.note}` : product.note}
                  </span>
                </span>
              </button>
            );
          })
        )}
        <button
          type="button"
          onClick={() => {
            setCustom(true);
            setSelected(null);
          }}
          className={
            custom
              ? "flex min-h-11 w-full items-center rounded-md bg-accent px-3 text-left text-sm font-semibold text-accent-foreground"
              : "flex min-h-11 w-full items-center rounded-md px-3 text-left text-sm font-medium text-muted"
          }
        >
          Tipe lain
        </button>
      </div>

      {custom ? (
        <label className="block space-y-1">
          <span className="text-xs font-medium text-muted">Nama tipe</span>
          <input
            value={customText}
            onChange={(event) => setCustomText(event.target.value)}
            placeholder="Ketik kode tipe"
            maxLength={48}
            className={fieldClass}
          />
        </label>
      ) : null}

      <div className="space-y-3">
        <p className="text-center text-xs font-medium text-muted">
          {modelName ? modelName : "Pilih tipe dulu"} · pcs
        </p>
        <QtyStepper value={qty} onChange={setQty} />
        <PrimaryButton disabled={!canSave} onClick={save}>
          Catat penjualan
        </PrimaryButton>
      </div>

      <section className="space-y-2">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-semibold">Catatan tanggal ini</h2>
          <p className="text-sm tabular-nums text-muted">{dayQty} pcs</p>
        </div>
        {daySales.length === 0 ? (
          <p className="text-sm text-muted">Belum ada yang laku. Pilih tipe, isi jumlah, lalu catat.</p>
        ) : (
          <ul className="overflow-hidden rounded-xl bg-surface">
            {daySales.map((sale) => (
              <li key={sale.id} className="border-b border-line px-4 py-2 last:border-b-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{sale.model}</p>
                    <p className="text-xs text-subtle">{CATEGORY_LABEL[sale.category]}</p>
                  </div>
                  {pendingDelete === sale.id ? null : (
                    <MiniQty value={sale.qty} onChange={(next) => setSaleQty(sale.id, next)} />
                  )}
                </div>
                {pendingDelete === sale.id ? (
                  <div className="mt-1 flex items-center justify-end gap-2">
                    <button type="button" className="h-11 px-3 text-sm text-muted" onClick={() => setPendingDelete(null)}>
                      Batal
                    </button>
                    <button
                      type="button"
                      className="h-11 px-3 text-sm font-semibold"
                      onClick={() => {
                        removeSale(sale.id);
                        setPendingDelete(null);
                        toast("Catatan dihapus");
                      }}
                    >
                      Hapus
                    </button>
                  </div>
                ) : (
                  <div className="flex justify-end">
                    <button type="button" className="h-11 px-1 text-sm text-subtle" onClick={() => setPendingDelete(sale.id)}>
                      Hapus
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
        <p className="text-xs text-subtle">Catatan tersimpan di HP ini.</p>
      </section>
    </div>
  );
}
