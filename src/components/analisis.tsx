import { useMemo, useState } from "react";
import { writeAnalisis } from "@/lib/analyze";
import { storeById } from "@/lib/catalog";
import { useSales } from "@/lib/sales-store";
import { buildRingkasan, inPeriod, periodLabel, scopeItems } from "@/lib/stats";
import type { Period } from "@/lib/types";
import { DateBar, PrimaryButton, Segment } from "@/components/ui";

const PERIODS: { id: Period; label: string }[] = [
  { id: "day", label: "Hari" },
  { id: "month", label: "Bulan" },
  { id: "year", label: "Tahun" },
];

export function Analisis({ today }: { today: string | null }) {
  const storeId = useSales((state) => state.storeId);
  const sales = useSales((state) => state.sales);
  const rivals = useSales((state) => state.rivals);
  const ai = useSales((state) => state.ai);
  const setAi = useSales((state) => state.setAi);
  const [mode, setMode] = useState<Period>("month");
  const [anchor, setAnchor] = useState<string | null>(null);
  const [both, setBoth] = useState(false);
  const active = anchor ?? today;

  const scoped = useMemo(() => {
    if (!active) return null;
    const periodSales = scopeItems(sales, storeId, both).filter((sale) => inPeriod(sale.date, mode, active));
    const periodRivals = scopeItems(rivals, storeId, both).filter((rival) => inPeriod(rival.date, mode, active));
    const storeLabel = both ? "Nusantara Jaya Komputer dan Info Komputer" : storeById(storeId).name;
    const period = periodLabel(active, mode);
    const fingerprint = buildRingkasan({
      storeLabel,
      period,
      sales: periodSales,
      rivals: periodRivals,
      mode,
      anchor: active,
    });
    if (!fingerprint) return null;
    return { periodSales, periodRivals, storeLabel, period, fingerprint };
  }, [sales, rivals, storeId, both, active, mode]);

  const cached = ai && scoped && ai.fingerprint === scoped.fingerprint ? ai.text : null;

  function run() {
    if (!scoped) return;
    setAi({
      fingerprint: scoped.fingerprint,
      text: writeAnalisis({
        storeLabel: scoped.storeLabel,
        period: scoped.period,
        sales: scoped.periodSales,
        rivals: scoped.periodRivals,
        both,
      }),
    });
  }

  return (
    <div className="space-y-4">
      <Segment label="Periode analisis" value={mode} onChange={setMode} options={PERIODS} />
      {active && today ? (
        <DateBar mode={mode} value={active} today={today} onChange={setAnchor} />
      ) : (
        <div className="h-11 rounded-md bg-surface" />
      )}
      <Segment
        label="Cakupan analisis"
        value={both ? "both" : "one"}
        onChange={(value) => setBoth(value === "both")}
        options={[
          { id: "one", label: "Toko ini" },
          { id: "both", label: "Kedua toko" },
        ]}
      />

      <PrimaryButton disabled={!scoped} onClick={run}>
        {cached ? "Analisis ulang" : "Buat analisis"}
      </PrimaryButton>
      {!scoped ? (
        <p className="text-sm text-muted">Catat penjualan atau saingan dulu. Analisis hanya membaca angka yang sudah ada.</p>
      ) : (
        <p className="text-xs text-subtle">Dihitung di HP ini dari catatanmu. Tidak perlu API, tidak ada biaya.</p>
      )}

      {cached ? (
        <article className="rounded-xl bg-surface p-4">
          <Rich text={cached} />
        </article>
      ) : null}
    </div>
  );
}

function Rich({ text }: { text: string }) {
  return (
    <div className="space-y-2">
      {text.split("\n").map((line, index) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={index} className="h-2" />;
        if (trimmed.startsWith("## ")) {
          return (
            <h2 key={index} className="pt-2 text-base font-semibold text-balance">
              {trimmed.slice(3)}
            </h2>
          );
        }
        const body = trimmed.replace(/^[-•]\s+/, "");
        const bullet = trimmed.startsWith("- ") || trimmed.startsWith("• ");
        return (
          <p key={index} className={bullet ? "pl-3 text-sm leading-normal text-muted" : "text-sm leading-normal text-pretty"}>
            {inline(body)}
          </p>
        );
      })}
    </div>
  );
}

function inline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
}