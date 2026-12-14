import { useEffect, useState } from "react";
import { LayoutList, PenLine, Scale, ScanSearch } from "lucide-react";
import { Analisis } from "@/components/analisis";
import { Catat } from "@/components/catat";
import { Rekap } from "@/components/rekap";
import { Saingan } from "@/components/saingan";
import { cn, Segment } from "@/components/ui";
import { STORES, storeById } from "@/lib/catalog";
import { useSales } from "@/lib/sales-store";
import { todayISO } from "@/lib/stats";
import type { TabId } from "@/lib/types";

const TABS: { id: TabId; label: string; icon: typeof PenLine }[] = [
  { id: "catat", label: "Catat", icon: PenLine },
  { id: "rekap", label: "Rekap", icon: LayoutList },
  { id: "saingan", label: "Saingan", icon: Scale },
  { id: "analisis", label: "Analisis", icon: ScanSearch },
];

export function LakuApp() {
  const [today, setToday] = useState<string | null>(null);
  const storeId = useSales((state) => state.storeId);
  const setStoreId = useSales((state) => state.setStoreId);
  const tab = useSales((state) => state.tab);
  const setTab = useSales((state) => state.setTab);

  useEffect(() => {
    setToday(todayISO());
    void useSales.persist.rehydrate();
  }, []);

  return (
    <div className="min-h-dvh bg-background">
      <div className="mx-auto w-full max-w-lg px-4 pb-28">
        <header className="safe-top sticky top-0 z-10 -mx-4 border-b border-line bg-background px-4 pb-3">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h1 className="text-xl font-semibold tracking-tight">Input Brother</h1>
            <p className="text-xs font-medium text-subtle">Promotor</p>
          </div>
          <Segment
            label="Toko yang dijaga"
            value={storeId}
            onChange={setStoreId}
            options={STORES.map((store) => ({ id: store.id, label: store.short }))}
          />
          <p className="mt-2 text-sm text-muted">{storeById(storeId).name}</p>
        </header>

        <div className="py-4">
          <div className={tab === "catat" ? "tab-in" : "hidden"}>
            <Catat today={today} />
          </div>
          {tab === "rekap" ? (
            <div className="tab-in">
              <Rekap today={today} />
            </div>
          ) : null}
          <div className={tab === "saingan" ? "tab-in" : "hidden"}>
            <Saingan today={today} visible={tab === "saingan"} />
          </div>
          {tab === "analisis" ? (
            <div className="tab-in">
              <Analisis today={today} />
            </div>
          ) : null}
        </div>
      </div>

      <div className="dock pointer-events-none fixed inset-x-0 bottom-0 z-20">
        <nav className="pointer-events-auto mx-auto grid w-full max-w-lg grid-cols-4 border-t border-line bg-background" aria-label="Bagian">
          {TABS.map((item) => {
            const Icon = item.icon;
            const on = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={on ? "page" : undefined}
                onClick={() => setTab(item.id)}
                className={cn(
                  "relative flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium",
                  on ? "text-foreground" : "text-subtle",
                )}
              >
                <span className={cn("absolute inset-x-5 top-0 h-px", on ? "bg-accent" : "bg-transparent")} />
                <Icon className="size-5" strokeWidth={1.75} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
