import { o as __toESM } from "../_runtime.mjs";
import { J as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Bar, c as Tooltip, i as CartesianGrid, n as YAxis, o as Cell, r as XAxis, s as ResponsiveContainer, t as BarChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bars-BHyIAB8d.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FILLS = [
	"var(--color-accent)",
	"var(--color-ink)",
	"var(--color-muted)",
	"var(--color-subtle)"
];
function useReducedMotion() {
	return (0, import_react.useSyncExternalStore)((onStoreChange) => {
		const media = window.matchMedia("(prefers-reduced-motion: reduce)");
		media.addEventListener("change", onStoreChange);
		return () => media.removeEventListener("change", onStoreChange);
	}, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);
}
function QtyBars({ data, varied = false }) {
	const reduce = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-48 w-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data,
				margin: {
					top: 8,
					right: 0,
					left: 0,
					bottom: 0
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						vertical: false,
						stroke: "var(--color-line)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "label",
						interval: data.length > 16 ? 2 : 0,
						tick: {
							fill: "var(--color-subtle)",
							fontSize: 10
						},
						axisLine: false,
						tickLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						allowDecimals: false,
						width: 28,
						tick: {
							fill: "var(--color-subtle)",
							fontSize: 10
						},
						axisLine: false,
						tickLine: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						cursor: { fill: "var(--color-raised)" },
						formatter: (value) => [`${value} pcs`, "Jumlah"],
						contentStyle: {
							background: "var(--color-surface)",
							border: "1px solid var(--color-line)",
							borderRadius: 14,
							color: "var(--color-foreground)"
						},
						labelStyle: { color: "var(--color-muted)" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "qty",
						fill: "var(--color-accent)",
						radius: [
							4,
							4,
							0,
							0
						],
						maxBarSize: 22,
						isAnimationActive: !reduce,
						children: varied ? data.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: FILLS[index % FILLS.length] }, entry.label)) : null
					})
				]
			})
		})
	});
}
//#endregion
export { QtyBars };
