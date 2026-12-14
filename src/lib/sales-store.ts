import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { clampQty } from "@/lib/stats";
import type { RivalSale, Sale, StoreId, TabId } from "@/lib/types";

type SaleInput = Omit<Sale, "id" | "at">;
type RivalInput = Omit<RivalSale, "id" | "at">;

type SalesState = {
  storeId: StoreId;
  tab: TabId;
  sales: Sale[];
  rivals: RivalSale[];
  ai: { fingerprint: string; text: string } | null;
  setStoreId: (storeId: StoreId) => void;
  setTab: (tab: TabId) => void;
  addSale: (input: SaleInput) => { model: string; qty: number; merged: boolean };
  setSaleQty: (id: string, qty: number) => void;
  removeSale: (id: string) => void;
  addRival: (input: RivalInput) => { label: string; qty: number; merged: boolean };
  setRivalQty: (id: string, qty: number) => void;
  removeRival: (id: string) => void;
  setAi: (ai: { fingerprint: string; text: string } | null) => void;
};

function uid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export const useSales = create<SalesState>()(
  persist(
    (set, get) => ({
      storeId: "njk",
      tab: "catat",
      sales: [],
      rivals: [],
      ai: null,
      setStoreId: (storeId) => set({ storeId }),
      setTab: (tab) => set({ tab }),
      addSale: (input) => {
        const qty = clampQty(input.qty);
        const model = input.model.trim();
        const current = get().sales;
        const index = current.findIndex(
          (sale) =>
            sale.storeId === input.storeId &&
            sale.date === input.date &&
            sale.category === input.category &&
            sale.model === model,
        );
        if (index >= 0) {
          const sales = current.slice();
          const nextQty = clampQty(sales[index].qty + qty);
          sales[index] = { ...sales[index], qty: nextQty, at: Date.now() };
          set({ sales });
          return { model, qty: nextQty, merged: true };
        }
        const sale: Sale = { ...input, model, qty, id: uid(), at: Date.now() };
        set({ sales: [sale, ...current] });
        return { model, qty, merged: false };
      },
      setSaleQty: (id, qty) =>
        set({
          sales: get().sales.map((sale) => (sale.id === id ? { ...sale, qty: clampQty(qty) } : sale)),
        }),
      removeSale: (id) => set({ sales: get().sales.filter((sale) => sale.id !== id) }),
      addRival: (input) => {
        const qty = clampQty(input.qty);
        const model = input.model.trim();
        const label = model || input.brand;
        const current = get().rivals;
        const index = current.findIndex(
          (rival) =>
            rival.storeId === input.storeId &&
            rival.date === input.date &&
            rival.brand === input.brand &&
            rival.category === input.category &&
            rival.model === model,
        );
        if (index >= 0) {
          const rivals = current.slice();
          const nextQty = clampQty(rivals[index].qty + qty);
          rivals[index] = { ...rivals[index], qty: nextQty, at: Date.now() };
          set({ rivals });
          return { label, qty: nextQty, merged: true };
        }
        const rival: RivalSale = { ...input, model, qty, id: uid(), at: Date.now() };
        set({ rivals: [rival, ...current] });
        return { label, qty, merged: false };
      },
      setRivalQty: (id, qty) =>
        set({
          rivals: get().rivals.map((rival) => (rival.id === id ? { ...rival, qty: clampQty(qty) } : rival)),
        }),
      removeRival: (id) => set({ rivals: get().rivals.filter((rival) => rival.id !== id) }),
      setAi: (ai) => set({ ai }),
    }),
    {
      name: "laku-brother-v1",
      skipHydration: true,
      storage: createJSONStorage(() =>
        typeof window === "undefined"
          ? { getItem: () => null, setItem: () => undefined, removeItem: () => undefined }
          : localStorage,
      ),
      partialize: (state) => ({
        storeId: state.storeId,
        tab: state.tab,
        sales: state.sales,
        rivals: state.rivals,
        ai: state.ai,
      }),
    },
  ),
);
