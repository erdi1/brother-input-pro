import { useSyncExternalStore } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const FILLS = ["var(--color-accent)", "var(--color-ink)", "var(--color-muted)", "var(--color-subtle)"];

function useReducedMotion() {
  return useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function QtyBars({
  data,
  varied = false,
}: {
  data: { label: string; qty: number }[];
  varied?: boolean;
}) {
  const reduce = useReducedMotion();
  const peak = data.reduce((max, point) => Math.max(max, point.qty), 0);
  const top = Math.max(1, peak);
  const step = top <= 4 ? 1 : Math.ceil(top / 4);
  const ticks: number[] = [];
  for (let value = 0; value <= top; value += step) ticks.push(value);
  if (ticks[ticks.length - 1] !== top) ticks.push(top);
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--color-line)" />
          <XAxis
            dataKey="label"
            interval={data.length > 16 ? 2 : 0}
            tick={{ fill: "var(--color-subtle)", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            ticks={ticks}
            domain={[0, top]}
            width={28}
            tick={{ fill: "var(--color-subtle)", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "var(--color-raised)" }}
            formatter={(value) => [`${value} pcs`, "Jumlah"]}
            contentStyle={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-line)",
              borderRadius: 14,
              color: "var(--color-foreground)",
            }}
            labelStyle={{ color: "var(--color-muted)" }}
          />
          <Bar dataKey="qty" fill="var(--color-accent)" radius={[4, 4, 0, 0]} maxBarSize={22} isAnimationActive={!reduce}>
            {varied
              ? data.map((entry, index) => <Cell key={entry.label} fill={FILLS[index % FILLS.length]} />)
              : null}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
