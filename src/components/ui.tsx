import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { periodLabel, samePeriod, shiftDate } from "@/lib/stats";
import type { Period } from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const fieldClass =
  "h-11 w-full rounded-md border border-line bg-background px-3 text-base text-foreground placeholder:text-subtle";

export function Segment<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T | null;
  onChange: (value: T) => void;
  options: readonly { id: T; label: string }[];
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="grid gap-1 rounded-lg bg-surface p-1"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((option) => {
        const on = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(option.id)}
            className={cn(
              "h-11 rounded-md px-2 text-sm font-medium",
              on ? "bg-accent text-accent-foreground" : "text-muted",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function IconButton({
  label,
  className,
  children,
  ...props
}: { label: string; children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "grid h-11 w-11 shrink-0 place-items-center rounded-md bg-raised text-foreground disabled:opacity-40",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function DateBar({
  mode,
  value,
  today,
  onChange,
}: {
  mode: Period;
  value: string;
  today: string;
  onChange: (value: string) => void;
}) {
  const here = samePeriod(value, today, mode);
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <IconButton label="Sebelumnya" onClick={() => onChange(shiftDate(value, mode, -1))}>
          <ChevronLeft className="size-5" strokeWidth={1.75} />
        </IconButton>
        <div className="relative flex h-11 min-w-0 flex-1 items-center justify-center rounded-md bg-surface px-3">
          <span className="truncate text-sm font-semibold">{periodLabel(value, mode)}</span>
          {mode !== "year" ? (
            <input
              type={mode === "month" ? "month" : "date"}
              aria-label={mode === "month" ? "Pilih bulan" : "Pilih tanggal"}
              value={mode === "month" ? value.slice(0, 7) : value}
              onChange={(event) => {
                const next = event.target.value;
                if (!next) return;
                onChange(mode === "month" ? `${next}-01` : next);
              }}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
          ) : null}
        </div>
        <IconButton label="Berikutnya" onClick={() => onChange(shiftDate(value, mode, 1))}>
          <ChevronRight className="size-5" strokeWidth={1.75} />
        </IconButton>
      </div>
      {here ? null : (
        <button type="button" onClick={() => onChange(today)} className="text-sm font-medium text-ink">
          Ke hari ini
        </button>
      )}
    </div>
  );
}

export function QtyStepper({ value, onChange }: { value: number; onChange: (qty: number) => void }) {
  return (
    <div className="flex items-center justify-center gap-2">
      <IconButton label="Kurangi" onClick={() => onChange(Math.max(1, value - 1))} disabled={value <= 1}>
        <Minus className="size-5" strokeWidth={1.75} />
      </IconButton>
      <label className="w-16 text-center">
        <span className="sr-only">Jumlah pcs</span>
        <input
          inputMode="numeric"
          value={String(value)}
          onChange={(event) => {
            const digits = event.target.value.replace(/\D/g, "");
            if (!digits) {
              onChange(1);
              return;
            }
            onChange(Math.min(999, Number(digits)));
          }}
          className="w-full bg-transparent text-center text-2xl font-semibold tabular-nums"
        />
      </label>
      <IconButton label="Tambah" onClick={() => onChange(Math.min(999, value + 1))} disabled={value >= 999}>
        <Plus className="size-5" strokeWidth={1.75} />
      </IconButton>
    </div>
  );
}

export function MiniQty({ value, onChange }: { value: number; onChange: (qty: number) => void }) {
  return (
    <div className="flex items-center">
      <button
        type="button"
        aria-label="Kurangi"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className="grid h-11 w-11 place-items-center rounded-sm disabled:opacity-40"
      >
        <Minus className="size-4" strokeWidth={1.75} />
      </button>
      <span className="w-7 text-center text-sm font-semibold tabular-nums">{value}</span>
      <button
        type="button"
        aria-label="Tambah"
        disabled={value >= 999}
        onClick={() => onChange(value + 1)}
        className="grid h-11 w-11 place-items-center rounded-sm disabled:opacity-40"
      >
        <Plus className="size-4" strokeWidth={1.75} />
      </button>
    </div>
  );
}

export function PrimaryButton({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      type="button"
      className={cn(
        "h-11 w-full rounded-md bg-accent text-sm font-semibold text-accent-foreground disabled:opacity-40",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
