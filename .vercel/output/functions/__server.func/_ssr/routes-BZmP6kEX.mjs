import { o as __toESM, r as __exportAll } from "../_runtime.mjs";
import { J as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { a as PenLine, c as ChevronRight, i as Plus, l as ChevronLeft, n as ScanSearch, o as Minus, r as Scale, s as LayoutList } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BZmP6kEX.js
var routes_BZmP6kEX_exports = /* @__PURE__ */ __exportAll({ component: () => Home });
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var analyzeSales = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input !== "object") throw new Error("Data tidak valid");
	const ringkasan = input.ringkasan;
	if (typeof ringkasan !== "string" || ringkasan.length < 8 || ringkasan.length > 12e3) throw new Error("Ringkasan tidak valid");
	return { ringkasan };
}).handler(createSsrRpc("756c319999e4438d9a6a6d9c55f18b06c315440611c555d6d1cd99f39071a345"));
var STORES = [{
	id: "njk",
	name: "Nusantara Jaya Komputer",
	short: "Nusantara Jaya"
}, {
	id: "info",
	name: "Info Komputer",
	short: "Info Komputer"
}];
var CATEGORIES = [
	{
		id: "inktank",
		label: "Ink tank"
	},
	{
		id: "scanner",
		label: "Scanner"
	},
	{
		id: "laser",
		label: "Laser"
	}
];
var BRANDS = [
	{
		id: "epson",
		label: "Epson"
	},
	{
		id: "canon",
		label: "Canon"
	},
	{
		id: "hp",
		label: "HP"
	}
];
var CATEGORY_LABEL = {
	inktank: "Ink tank",
	scanner: "Scanner",
	laser: "Laser"
};
var BRAND_LABEL = {
	epson: "Epson",
	canon: "Canon",
	hp: "HP"
};
var PRODUCTS = [
	{
		model: "DCP-T220",
		category: "inktank",
		note: "Print, scan, copy · USB"
	},
	{
		model: "DCP-T230",
		category: "inktank",
		note: "Print, scan, copy · USB"
	},
	{
		model: "DCP-T420W",
		category: "inktank",
		note: "Wi-Fi · print, scan, copy"
	},
	{
		model: "DCP-T426W",
		category: "inktank",
		note: "Wi-Fi · print, scan, copy"
	},
	{
		model: "DCP-T430W",
		category: "inktank",
		note: "Wi-Fi · print, scan, copy"
	},
	{
		model: "DCP-T520W",
		category: "inktank",
		note: "Wi-Fi · print, scan, copy"
	},
	{
		model: "DCP-T720DW",
		category: "inktank",
		note: "Wi-Fi · dupleks · ADF"
	},
	{
		model: "DCP-T730DW",
		category: "inktank",
		note: "Wi-Fi · dupleks · ADF"
	},
	{
		model: "DCP-T820DW",
		category: "inktank",
		note: "Wi-Fi · dupleks · cepat"
	},
	{
		model: "DCP-T830DW",
		category: "inktank",
		note: "Wi-Fi · LAN · dupleks · ADF"
	},
	{
		model: "MFC-T920DW",
		category: "inktank",
		note: "Wi-Fi · fax · dupleks"
	},
	{
		model: "MFC-T930DW",
		category: "inktank",
		note: "Wi-Fi · LAN · fax · dupleks"
	},
	{
		model: "HL-T4000DW",
		category: "inktank",
		note: "Cetak saja · Wi-Fi · dupleks"
	},
	{
		model: "MFC-T4500DW",
		category: "inktank",
		note: "A3 · fax · Wi-Fi · dupleks"
	},
	{
		model: "HL-B2180DW",
		category: "laser",
		note: "Mono · cetak · Wi-Fi · 34 ppm"
	},
	{
		model: "HL-B2080DW",
		category: "laser",
		note: "Mono · cetak · Wi-Fi"
	},
	{
		model: "HL-L2360DN",
		category: "laser",
		note: "Mono · cetak · LAN · 30 ppm"
	},
	{
		model: "DCP-B7535DW",
		category: "laser",
		note: "Mono · scan, copy · Wi-Fi · ADF"
	},
	{
		model: "DCP-B7640DW",
		category: "laser",
		note: "Mono · scan, copy · Wi-Fi · ADF"
	},
	{
		model: "MFC-B7715DW",
		category: "laser",
		note: "Mono · multifungsi · Wi-Fi"
	},
	{
		model: "MFC-B7810DW",
		category: "laser",
		note: "Mono · fax · Wi-Fi · ADF"
	},
	{
		model: "HL-L5210DN",
		category: "laser",
		note: "Mono · cetak · LAN · 48 ppm"
	},
	{
		model: "MFC-L5915DW",
		category: "laser",
		note: "Mono · fax · 50 ppm"
	},
	{
		model: "MFC-L6900DW",
		category: "laser",
		note: "Mono · volume tinggi · 50 ppm"
	},
	{
		model: "HL-L3240CDW",
		category: "laser",
		note: "Warna · cetak · Wi-Fi"
	},
	{
		model: "HL-L3280CDW",
		category: "laser",
		note: "Warna · cetak · Wi-Fi"
	},
	{
		model: "DCP-L3560CDW",
		category: "laser",
		note: "Warna · scan, copy · Wi-Fi"
	},
	{
		model: "MFC-L3760CDW",
		category: "laser",
		note: "Warna · fax · Wi-Fi"
	},
	{
		model: "MFC-L8340CDW",
		category: "laser",
		note: "Warna · fax · 30 ppm"
	},
	{
		model: "DS-640",
		category: "scanner",
		note: "Portable · ringkas"
	},
	{
		model: "ADS-1200",
		category: "scanner",
		note: "Meja · USB"
	},
	{
		model: "ADS-1300",
		category: "scanner",
		note: "Portable · USB-C"
	},
	{
		model: "ADS-1700W",
		category: "scanner",
		note: "Kompak · Wi-Fi"
	},
	{
		model: "ADS-1350W",
		category: "scanner",
		note: "Portable · Wi-Fi · dupleks"
	},
	{
		model: "ADS-1800W",
		category: "scanner",
		note: "Portable · layar · Wi-Fi"
	},
	{
		model: "ADS-3100",
		category: "scanner",
		note: "Meja"
	},
	{
		model: "ADS-3300W",
		category: "scanner",
		note: "Meja · Wi-Fi"
	},
	{
		model: "ADS-4300N",
		category: "scanner",
		note: "Meja · LAN · 40 ppm"
	},
	{
		model: "ADS-4700W",
		category: "scanner",
		note: "Meja · Wi-Fi"
	},
	{
		model: "ADS-4900W",
		category: "scanner",
		note: "Meja · volume tinggi · Wi-Fi"
	}
];
function storeById(id) {
	return STORES.find((store) => store.id === id) ?? STORES[0];
}
var MONTHS = [
	"Januari",
	"Februari",
	"Maret",
	"April",
	"Mei",
	"Juni",
	"Juli",
	"Agustus",
	"September",
	"Oktober",
	"November",
	"Desember"
];
var MONTHS_SHORT = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"Mei",
	"Jun",
	"Jul",
	"Agu",
	"Sep",
	"Okt",
	"Nov",
	"Des"
];
var DAYS = [
	"Minggu",
	"Senin",
	"Selasa",
	"Rabu",
	"Kamis",
	"Jumat",
	"Sabtu"
];
function toISO(dt) {
	return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}
function todayISO() {
	return toISO(/* @__PURE__ */ new Date());
}
function shiftDate(anchor, mode, dir) {
	const [y, m, d] = anchor.split("-").map(Number);
	const dt = new Date(y, (m || 1) - 1, d || 1);
	if (mode === "day") dt.setDate(dt.getDate() + dir);
	else if (mode === "month") dt.setMonth(dt.getMonth() + dir);
	else dt.setFullYear(dt.getFullYear() + dir);
	return toISO(dt);
}
function periodLabel(anchor, mode) {
	const [y, m, d] = anchor.split("-").map(Number);
	const dt = new Date(y, m - 1, d);
	if (mode === "year") return String(y);
	if (mode === "month") return `${MONTHS[m - 1]} ${y}`;
	return `${DAYS[dt.getDay()]}, ${d} ${MONTHS_SHORT[m - 1]} ${y}`;
}
function shortDate(anchor) {
	const [, m, d] = anchor.split("-").map(Number);
	return `${d} ${MONTHS_SHORT[(m || 1) - 1]}`;
}
function samePeriod(a, b, mode) {
	if (mode === "day") return a === b;
	if (mode === "month") return a.slice(0, 7) === b.slice(0, 7);
	return a.slice(0, 4) === b.slice(0, 4);
}
function inPeriod(date, mode, anchor) {
	return samePeriod(date, anchor, mode);
}
function scopeItems(items, storeId, both) {
	if (both) return items;
	return items.filter((item) => item.storeId === storeId);
}
function sumQty(items) {
	let n = 0;
	for (const item of items) n += item.qty;
	return n;
}
function categoryTotals(sales) {
	const totals = {
		inktank: 0,
		scanner: 0,
		laser: 0
	};
	for (const sale of sales) totals[sale.category] += sale.qty;
	return totals;
}
function modelRows(sales) {
	const map = /* @__PURE__ */ new Map();
	for (const sale of sales) {
		const key = `${sale.category}|${sale.model}`;
		let row = map.get(key);
		if (!row) {
			row = {
				model: sale.model,
				category: sale.category,
				qty: 0,
				njk: 0,
				info: 0
			};
			map.set(key, row);
		}
		row.qty += sale.qty;
		row[sale.storeId] += sale.qty;
	}
	return [...map.values()].sort((a, b) => b.qty - a.qty || a.model.localeCompare(b.model, "id"));
}
function timeline(sales, mode, anchor) {
	if (mode === "year") {
		const counts = Array.from({ length: 12 }, () => 0);
		const year = anchor.slice(0, 4);
		for (const sale of sales) {
			if (!sale.date.startsWith(year)) continue;
			const index = Number(sale.date.slice(5, 7)) - 1;
			if (index >= 0 && index < 12) counts[index] += sale.qty;
		}
		return MONTHS_SHORT.map((label, index) => ({
			label,
			qty: counts[index] ?? 0
		}));
	}
	if (mode === "month") {
		const [y, m] = anchor.split("-").map(Number);
		const last = new Date(y, m, 0).getDate();
		const counts = Array.from({ length: last }, () => 0);
		const prefix = anchor.slice(0, 7);
		for (const sale of sales) {
			if (!sale.date.startsWith(prefix)) continue;
			const index = Number(sale.date.slice(8, 10)) - 1;
			if (index >= 0 && index < last) counts[index] += sale.qty;
		}
		return counts.map((qty, index) => ({
			label: String(index + 1),
			qty
		}));
	}
	return [];
}
function brandMatrix(rivals) {
	const blank = () => ({
		inktank: 0,
		scanner: 0,
		laser: 0,
		total: 0
	});
	const matrix = {
		epson: blank(),
		canon: blank(),
		hp: blank()
	};
	for (const rival of rivals) {
		matrix[rival.brand][rival.category] += rival.qty;
		matrix[rival.brand].total += rival.qty;
	}
	return matrix;
}
function clampQty(value) {
	if (!Number.isFinite(value)) return 1;
	return Math.max(1, Math.min(999, Math.round(value)));
}
function buildRingkasan(input) {
	const brother = sumQty(input.sales);
	if (brother + sumQty(input.rivals) === 0) return null;
	const cats = categoryTotals(input.sales);
	const lines = [
		`Toko: ${input.storeLabel}`,
		`Periode: ${input.period}`,
		"",
		"Brother",
		`Total: ${brother} pcs`,
		`Ink tank: ${cats.inktank}`,
		`Scanner: ${cats.scanner}`,
		`Laser: ${cats.laser}`
	];
	const rows = modelRows(input.sales).slice(0, 15);
	if (rows.length) {
		lines.push("Per tipe:");
		for (const row of rows) lines.push(`- ${row.model} (${CATEGORY_LABEL[row.category]}): ${row.qty}`);
	}
	if (input.mode !== "day") {
		const points = timeline(input.sales, input.mode, input.anchor).filter((point) => point.qty > 0);
		if (points.length) {
			lines.push(input.mode === "month" ? "Hari yang ada penjualan:" : "Bulan yang ada penjualan:");
			lines.push(points.map((point) => `${point.label}:${point.qty}`).join(", "));
		}
	}
	lines.push("", "Saingan");
	const matrix = brandMatrix(input.rivals);
	for (const brand of [
		"epson",
		"canon",
		"hp"
	]) {
		const bucket = matrix[brand];
		lines.push(`${BRAND_LABEL[brand]}: ${bucket.total} (Ink tank ${bucket.inktank}, Scanner ${bucket.scanner}, Laser ${bucket.laser})`);
	}
	const named = /* @__PURE__ */ new Map();
	for (const rival of input.rivals) {
		if (!rival.model.trim()) continue;
		const key = `${BRAND_LABEL[rival.brand]} ${rival.model.trim()} (${CATEGORY_LABEL[rival.category]})`;
		named.set(key, (named.get(key) ?? 0) + rival.qty);
	}
	const namedRows = [...named.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
	if (namedRows.length) {
		lines.push("Tipe saingan yang disebut:");
		for (const [name, qty] of namedRows) lines.push(`- ${name}: ${qty}`);
	}
	const byStore = STORES.map((store) => {
		const qty = input.sales.filter((sale) => sale.storeId === store.id).reduce((sum, sale) => sum + sale.qty, 0);
		return `${store.short}: ${qty}`;
	});
	lines.push("", `Per toko Brother: ${byStore.join(", ")}`);
	return lines.join("\n");
}
function uid() {
	if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
var useSales = create()(persist((set, get) => ({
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
		const index = current.findIndex((sale) => sale.storeId === input.storeId && sale.date === input.date && sale.category === input.category && sale.model === model);
		if (index >= 0) {
			const sales = current.slice();
			const nextQty = clampQty(sales[index].qty + qty);
			sales[index] = {
				...sales[index],
				qty: nextQty,
				at: Date.now()
			};
			set({ sales });
			return {
				model,
				qty: nextQty,
				merged: true
			};
		}
		set({ sales: [{
			...input,
			model,
			qty,
			id: uid(),
			at: Date.now()
		}, ...current] });
		return {
			model,
			qty,
			merged: false
		};
	},
	setSaleQty: (id, qty) => set({ sales: get().sales.map((sale) => sale.id === id ? {
		...sale,
		qty: clampQty(qty)
	} : sale) }),
	removeSale: (id) => set({ sales: get().sales.filter((sale) => sale.id !== id) }),
	addRival: (input) => {
		const qty = clampQty(input.qty);
		const model = input.model.trim();
		const label = model || input.brand;
		const current = get().rivals;
		const index = current.findIndex((rival) => rival.storeId === input.storeId && rival.date === input.date && rival.brand === input.brand && rival.category === input.category && rival.model === model);
		if (index >= 0) {
			const rivals = current.slice();
			const nextQty = clampQty(rivals[index].qty + qty);
			rivals[index] = {
				...rivals[index],
				qty: nextQty,
				at: Date.now()
			};
			set({ rivals });
			return {
				label,
				qty: nextQty,
				merged: true
			};
		}
		set({ rivals: [{
			...input,
			model,
			qty,
			id: uid(),
			at: Date.now()
		}, ...current] });
		return {
			label,
			qty,
			merged: false
		};
	},
	setRivalQty: (id, qty) => set({ rivals: get().rivals.map((rival) => rival.id === id ? {
		...rival,
		qty: clampQty(qty)
	} : rival) }),
	removeRival: (id) => set({ rivals: get().rivals.filter((rival) => rival.id !== id) }),
	setAi: (ai) => set({ ai })
}), {
	name: "laku-brother-v1",
	skipHydration: true,
	storage: createJSONStorage(() => typeof window === "undefined" ? {
		getItem: () => null,
		setItem: () => void 0,
		removeItem: () => void 0
	} : localStorage),
	partialize: (state) => ({
		storeId: state.storeId,
		tab: state.tab,
		sales: state.sales,
		rivals: state.rivals,
		ai: state.ai
	})
}));
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var fieldClass = "h-11 w-full rounded-md border border-line bg-background px-3 text-base text-foreground placeholder:text-subtle";
function Segment({ label, value, onChange, options }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "radiogroup",
		"aria-label": label,
		className: "grid gap-1 rounded-lg bg-surface p-1",
		style: { gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` },
		children: options.map((option) => {
			const on = option.id === value;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "radio",
				"aria-checked": on,
				onClick: () => onChange(option.id),
				className: cn("h-11 rounded-md px-2 text-sm font-medium", on ? "bg-accent text-accent-foreground" : "text-muted"),
				children: option.label
			}, option.id);
		})
	});
}
function IconButton({ label, className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		className: cn("grid h-11 w-11 shrink-0 place-items-center rounded-md bg-raised text-foreground disabled:opacity-40", className),
		...props,
		children
	});
}
function DateBar({ mode, value, today, onChange }) {
	const here = samePeriod(value, today, mode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: "Sebelumnya",
					onClick: () => onChange(shiftDate(value, mode, -1)),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
						className: "size-5",
						strokeWidth: 1.75
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex h-11 min-w-0 flex-1 items-center justify-center rounded-md bg-surface px-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate text-sm font-semibold",
						children: periodLabel(value, mode)
					}), mode !== "year" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: mode === "month" ? "month" : "date",
						"aria-label": mode === "month" ? "Pilih bulan" : "Pilih tanggal",
						value: mode === "month" ? value.slice(0, 7) : value,
						onChange: (event) => {
							const next = event.target.value;
							if (!next) return;
							onChange(mode === "month" ? `${next}-01` : next);
						},
						className: "absolute inset-0 cursor-pointer opacity-0"
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: "Berikutnya",
					onClick: () => onChange(shiftDate(value, mode, 1)),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
						className: "size-5",
						strokeWidth: 1.75
					})
				})
			]
		}), here ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => onChange(today),
			className: "text-sm font-medium text-ink",
			children: "Ke hari ini"
		})]
	});
}
function QtyStepper({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-center gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				label: "Kurangi",
				onClick: () => onChange(Math.max(1, value - 1)),
				disabled: value <= 1,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
					className: "size-5",
					strokeWidth: 1.75
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "w-16 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Jumlah pcs"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					inputMode: "numeric",
					value: String(value),
					onChange: (event) => {
						const digits = event.target.value.replace(/\D/g, "");
						if (!digits) {
							onChange(1);
							return;
						}
						onChange(Math.min(999, Number(digits)));
					},
					className: "w-full bg-transparent text-center text-2xl font-semibold tabular-nums"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				label: "Tambah",
				onClick: () => onChange(Math.min(999, value + 1)),
				disabled: value >= 999,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
					className: "size-5",
					strokeWidth: 1.75
				})
			})
		]
	});
}
function MiniQty({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": "Kurangi",
				disabled: value <= 1,
				onClick: () => onChange(value - 1),
				className: "grid h-11 w-11 place-items-center rounded-sm disabled:opacity-40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
					className: "size-4",
					strokeWidth: 1.75
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-7 text-center text-sm font-semibold tabular-nums",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": "Tambah",
				disabled: value >= 999,
				onClick: () => onChange(value + 1),
				className: "grid h-11 w-11 place-items-center rounded-sm disabled:opacity-40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
					className: "size-4",
					strokeWidth: 1.75
				})
			})
		]
	});
}
function PrimaryButton({ children, className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: cn("h-11 w-full rounded-md bg-accent text-sm font-semibold text-accent-foreground disabled:opacity-40", className),
		...props,
		children
	});
}
var PERIODS$1 = [
	{
		id: "day",
		label: "Hari"
	},
	{
		id: "month",
		label: "Bulan"
	},
	{
		id: "year",
		label: "Tahun"
	}
];
function Analisis({ today }) {
	const storeId = useSales((state) => state.storeId);
	const sales = useSales((state) => state.sales);
	const rivals = useSales((state) => state.rivals);
	const ai = useSales((state) => state.ai);
	const setAi = useSales((state) => state.setAi);
	const [mode, setMode] = (0, import_react.useState)("month");
	const [anchor, setAnchor] = (0, import_react.useState)(null);
	const [both, setBoth] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const active = anchor ?? today;
	const ringkasan = (0, import_react.useMemo)(() => {
		if (!active) return null;
		const periodSales = scopeItems(sales, storeId, both).filter((sale) => inPeriod(sale.date, mode, active));
		const periodRivals = scopeItems(rivals, storeId, both).filter((rival) => inPeriod(rival.date, mode, active));
		return buildRingkasan({
			storeLabel: both ? "Nusantara Jaya Komputer dan Info Komputer" : storeById(storeId).name,
			period: periodLabel(active, mode),
			sales: periodSales,
			rivals: periodRivals,
			mode,
			anchor: active
		});
	}, [
		sales,
		rivals,
		storeId,
		both,
		active,
		mode
	]);
	const cached = ai && ringkasan && ai.fingerprint === ringkasan ? ai.text : null;
	async function run() {
		if (!ringkasan || loading) return;
		setLoading(true);
		setError(null);
		try {
			const result = await analyzeSales({ data: { ringkasan } });
			if (!result.ok) {
				setError(result.error);
				return;
			}
			setAi({
				fingerprint: ringkasan,
				text: result.text
			});
		} catch (caught) {
			setError(caught instanceof Error ? caught.message : "Analisis gagal");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
				label: "Periode analisis",
				value: mode,
				onChange: setMode,
				options: PERIODS$1
			}),
			active && today ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateBar, {
				mode,
				value: active,
				today,
				onChange: setAnchor
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-11 rounded-md bg-surface" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
				label: "Cakupan analisis",
				value: both ? "both" : "one",
				onChange: (value) => setBoth(value === "both"),
				options: [{
					id: "one",
					label: "Toko ini"
				}, {
					id: "both",
					label: "Kedua toko"
				}]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
				disabled: !ringkasan || loading,
				onClick: () => void run(),
				children: loading ? "Membaca catatan…" : cached ? "Analisis ulang" : "Buat analisis"
			}),
			!ringkasan ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Catat penjualan atau saingan dulu. Analisis hanya membaca angka yang sudah ada."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-subtle",
				children: "Yang dikirim hanya ringkasan angka, bukan nama pembeli."
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-foreground",
				children: error
			}) : null,
			cached ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
				className: "rounded-xl bg-surface p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rich, { text: cached })
			}) : null
		]
	});
}
function Rich({ text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-2",
		children: text.split("\n").map((line, index) => {
			const trimmed = line.trim();
			if (!trimmed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2" }, index);
			if (trimmed.startsWith("## ")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "pt-2 text-base font-semibold text-balance",
				children: trimmed.slice(3)
			}, index);
			const body = trimmed.replace(/^[-•]\s+/, "");
			const bullet = trimmed.startsWith("- ") || trimmed.startsWith("• ");
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: bullet ? "pl-3 text-sm leading-normal text-muted" : "text-sm leading-normal text-pretty",
				children: inline(body)
			}, index);
		})
	});
}
function inline(text) {
	return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
		if (part.startsWith("**") && part.endsWith("**")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
			className: "font-semibold text-foreground",
			children: part.slice(2, -2)
		}, index);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: part }, index);
	});
}
function Catat({ today }) {
	const storeId = useSales((state) => state.storeId);
	const sales = useSales((state) => state.sales);
	const addSale = useSales((state) => state.addSale);
	const setSaleQty = useSales((state) => state.setSaleQty);
	const removeSale = useSales((state) => state.removeSale);
	const [date, setDate] = (0, import_react.useState)(null);
	const [category, setCategory] = (0, import_react.useState)("inktank");
	const [query, setQuery] = (0, import_react.useState)("");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [custom, setCustom] = (0, import_react.useState)(false);
	const [customText, setCustomText] = (0, import_react.useState)("");
	const [qty, setQty] = (0, import_react.useState)(1);
	const [pendingDelete, setPendingDelete] = (0, import_react.useState)(null);
	const activeDate = date ?? today;
	const products = (0, import_react.useMemo)(() => {
		const needle = query.trim().toLowerCase();
		return PRODUCTS.filter((product) => {
			if (!needle) return product.category === category;
			return product.model.toLowerCase().includes(needle) || product.note.toLowerCase().includes(needle);
		});
	}, [category, query]);
	const daySales = (0, import_react.useMemo)(() => {
		if (!activeDate) return [];
		return sales.filter((sale) => sale.storeId === storeId && sale.date === activeDate).sort((a, b) => b.at - a.at);
	}, [
		sales,
		storeId,
		activeDate
	]);
	const dayQty = daySales.reduce((sum, sale) => sum + sale.qty, 0);
	const modelName = custom ? customText.trim().replace(/\s+/g, " ") : selected ?? "";
	const canSave = Boolean(activeDate) && modelName.length >= 2 && qty >= 1;
	function save() {
		if (!activeDate || !canSave) return;
		const result = addSale({
			storeId,
			date: activeDate,
			category,
			model: modelName,
			qty
		});
		toast(result.merged ? `${result.model} jadi ${result.qty} pcs` : `${result.model} tercatat, ${qty} pcs`);
		setQty(1);
		setSelected(null);
		setCustom(false);
		setCustomText("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			activeDate && today ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateBar, {
				mode: "day",
				value: activeDate,
				today,
				onChange: setDate
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-11 rounded-md bg-surface" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
				label: "Kategori",
				value: category,
				onChange: (next) => {
					setCategory(next);
					setSelected(null);
					setCustom(false);
				},
				options: CATEGORIES
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "Cari tipe, contoh T730 atau ADS",
				"aria-label": "Cari tipe",
				className: fieldClass
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-h-60 overflow-y-auto rounded-lg bg-surface p-1",
				children: [products.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-3 py-4 text-sm text-muted",
					children: "Tidak ada tipe dengan kata itu."
				}) : products.map((product) => {
					const on = !custom && selected === product.model;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setCategory(product.category);
							setSelected(product.model);
							setCustom(false);
						},
						className: on ? "flex min-h-11 w-full items-center justify-between gap-3 rounded-md bg-accent px-3 py-2 text-left text-accent-foreground" : "flex min-h-11 w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-sm font-semibold",
								children: product.model
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: on ? "block truncate text-xs text-accent-foreground/70" : "block truncate text-xs text-subtle",
								children: query.trim() ? `${CATEGORY_LABEL[product.category]} · ${product.note}` : product.note
							})]
						})
					}, product.model);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setCustom(true);
						setSelected(null);
					},
					className: custom ? "flex min-h-11 w-full items-center rounded-md bg-accent px-3 text-left text-sm font-semibold text-accent-foreground" : "flex min-h-11 w-full items-center rounded-md px-3 text-left text-sm font-medium text-muted",
					children: "Tipe lain"
				})]
			}),
			custom ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-medium text-muted",
					children: "Nama tipe"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: customText,
					onChange: (event) => setCustomText(event.target.value),
					placeholder: "Ketik kode tipe",
					maxLength: 48,
					className: fieldClass
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-center text-xs font-medium text-muted",
						children: [modelName ? modelName : "Pilih tipe dulu", " · pcs"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QtyStepper, {
						value: qty,
						onChange: setQty
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
						disabled: !canSave,
						onClick: save,
						children: "Catat penjualan"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold",
							children: "Catatan tanggal ini"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm tabular-nums text-muted",
							children: [dayQty, " pcs"]
						})]
					}),
					daySales.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Belum ada yang laku. Pilih tipe, isi jumlah, lalu catat."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "overflow-hidden rounded-xl bg-surface",
						children: daySales.map((sale) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-b border-line px-4 py-2 last:border-b-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm font-semibold",
										children: sale.model
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-subtle",
										children: CATEGORY_LABEL[sale.category]
									})]
								}), pendingDelete === sale.id ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniQty, {
									value: sale.qty,
									onChange: (next) => setSaleQty(sale.id, next)
								})]
							}), pendingDelete === sale.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 flex items-center justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-11 px-3 text-sm text-muted",
									onClick: () => setPendingDelete(null),
									children: "Batal"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-11 px-3 text-sm font-semibold",
									onClick: () => {
										removeSale(sale.id);
										setPendingDelete(null);
										toast("Catatan dihapus");
									},
									children: "Hapus"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-11 px-1 text-sm text-subtle",
									onClick: () => setPendingDelete(sale.id),
									children: "Hapus"
								})
							})]
						}, sale.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-subtle",
						children: "Catatan tersimpan di HP ini."
					})
				]
			})
		]
	});
}
function pdfSafe(value) {
	return value.replace(/[^\x20-\x7E]/g, "").trim() || "-";
}
function slug(value) {
	return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);
}
function need(doc, y, height) {
	if (y + height <= 280) return y;
	doc.addPage();
	return 18;
}
async function exportRecap(input) {
	const { jsPDF } = await import("../_libs/jspdf.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	const doc = new jsPDF({
		unit: "mm",
		format: "a4"
	});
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
	[
		["Ink tank", totals.inktank],
		["Scanner", totals.scanner],
		["Laser", totals.laser]
	].forEach((cat, index) => {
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
		qty: input.sales.filter((sale) => sale.storeId === store.id).reduce((sum, sale) => sum + sale.qty, 0)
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
	doc.setLineWidth(.2);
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
	if (BRANDS.reduce((sum, brand) => sum + matrix[brand.id].total, 0) > 0) {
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
			doc.text(`${BRAND_LABEL[brand.id]}: ${bucket.total} pcs  (Ink tank ${bucket.inktank}, Scanner ${bucket.scanner}, Laser ${bucket.laser})`, 16, y);
			y += 6;
		}
	}
	const pageCount = doc.getNumberOfPages();
	for (let page = 1; page <= pageCount; page += 1) {
		doc.setPage(page);
		doc.setFont("helvetica", "normal");
		doc.setFontSize(8);
		doc.setTextColor(130, 134, 142);
		doc.text("Laku · catatan promotor Brother. Bukan laporan resmi pabrik.", 16, 290);
		doc.text(String(page), 194, 290, { align: "right" });
	}
	const filename = `rekap-brother-${slug(input.period)}-${slug(input.storeLabel)}.pdf`;
	const blob = doc.output("blob");
	const file = new File([blob], filename, { type: "application/pdf" });
	if (typeof navigator !== "undefined" && navigator.canShare?.({ files: [file] })) try {
		await navigator.share({
			files: [file],
			title: "Rekap penjualan Brother"
		});
		return "shared";
	} catch (error) {
		if (error instanceof DOMException && error.name === "AbortError") return "aborted";
	}
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();
	setTimeout(() => URL.revokeObjectURL(url), 4e3);
	return "downloaded";
}
var QtyBars$1 = (0, import_react.lazy)(() => import("./bars-BHyIAB8d.mjs").then((mod) => ({ default: mod.QtyBars })));
var PERIODS = [
	{
		id: "day",
		label: "Hari"
	},
	{
		id: "month",
		label: "Bulan"
	},
	{
		id: "year",
		label: "Tahun"
	}
];
function Rekap({ today }) {
	const storeId = useSales((state) => state.storeId);
	const sales = useSales((state) => state.sales);
	const rivals = useSales((state) => state.rivals);
	const [mode, setMode] = (0, import_react.useState)("day");
	const [anchor, setAnchor] = (0, import_react.useState)(null);
	const [both, setBoth] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const active = anchor ?? today;
	const periodSales = (0, import_react.useMemo)(() => {
		if (!active) return [];
		return scopeItems(sales, storeId, both).filter((sale) => inPeriod(sale.date, mode, active));
	}, [
		sales,
		storeId,
		both,
		active,
		mode
	]);
	const periodRivals = (0, import_react.useMemo)(() => {
		if (!active) return [];
		return scopeItems(rivals, storeId, both).filter((rival) => inPeriod(rival.date, mode, active));
	}, [
		rivals,
		storeId,
		both,
		active,
		mode
	]);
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
			if (await exportRecap({
				storeLabel: both ? "Nusantara Jaya Komputer dan Info Komputer" : store.name,
				period: periodLabel(active, mode),
				sales: periodSales,
				rivals: periodRivals
			}) === "downloaded") toast("PDF terunduh");
		} catch {
			toast("PDF gagal dibuat");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
				label: "Periode rekap",
				value: mode,
				onChange: setMode,
				options: PERIODS
			}),
			active && today ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateBar, {
				mode,
				value: active,
				today,
				onChange: setAnchor
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-11 rounded-md bg-surface" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
				label: "Cakupan toko",
				value: both ? "both" : "one",
				onChange: (value) => setBoth(value === "both"),
				options: [{
					id: "one",
					label: "Toko ini"
				}, {
					id: "both",
					label: "Kedua toko"
				}]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-5xl font-semibold tracking-tight tabular-nums",
				children: total
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"pcs · ",
					active ? periodLabel(active, mode) : "Memuat",
					" · ",
					both ? "kedua toko" : store.short
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden rounded-xl bg-surface",
				children: CATEGORIES.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-line px-4 py-3 last:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm",
						children: category.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-lg font-semibold tabular-nums",
						children: [totals[category.id], " pcs"]
					})]
				}, category.id))
			}),
			both && total > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm tabular-nums text-subtle",
				children: [
					"Nusantara Jaya ",
					periodSales.filter((sale) => sale.storeId === "njk").reduce((sum, sale) => sum + sale.qty, 0),
					" · ",
					"Info Komputer ",
					periodSales.filter((sale) => sale.storeId === "info").reduce((sum, sale) => sum + sale.qty, 0)
				]
			}) : null,
			rows[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"Paling laris ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-foreground",
						children: rows[0].model
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tabular-nums",
						children: [
							" · ",
							rows[0].qty,
							" pcs"
						]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Belum ada penjualan pada periode ini."
			}),
			showChart ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold",
					children: mode === "month" ? "Pcs per tanggal" : "Pcs per bulan"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-48 rounded-xl bg-surface" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QtyBars$1, { data: series })
				})]
			}) : null,
			rows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "overflow-hidden rounded-xl bg-surface",
				children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 border-b border-line px-4 py-3 last:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm font-semibold",
							children: row.model
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-subtle",
							children: [
								CATEGORY_LABEL[row.category],
								both && row.njk ? ` · Nusantara ${row.njk}` : "",
								both && row.info ? ` · Info ${row.info}` : ""
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold tabular-nums",
						children: row.qty
					})]
				}, `${row.category}-${row.model}`))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
				disabled: total === 0 || busy || !active,
				onClick: () => void download(),
				children: busy ? "Menyiapkan PDF…" : "Unduh PDF"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-subtle",
				children: "PDF memuat total ink tank, scanner, dan laser. Di iPhone, tombol ini juga bisa membuka lembar berbagi."
			})
		]
	});
}
var QtyBars = (0, import_react.lazy)(() => import("./bars-BHyIAB8d.mjs").then((mod) => ({ default: mod.QtyBars })));
var MIX = [
	{
		key: "brother",
		label: "Brother",
		className: "bg-accent"
	},
	{
		key: "epson",
		label: "Epson",
		className: "bg-ink"
	},
	{
		key: "canon",
		label: "Canon",
		className: "bg-muted"
	},
	{
		key: "hp",
		label: "HP",
		className: "bg-subtle"
	}
];
function Saingan({ today, visible }) {
	const storeId = useSales((state) => state.storeId);
	const sales = useSales((state) => state.sales);
	const rivals = useSales((state) => state.rivals);
	const addRival = useSales((state) => state.addRival);
	const setRivalQty = useSales((state) => state.setRivalQty);
	const removeRival = useSales((state) => state.removeRival);
	const [mode, setMode] = (0, import_react.useState)("day");
	const [anchor, setAnchor] = (0, import_react.useState)(null);
	const [brand, setBrand] = (0, import_react.useState)(null);
	const [category, setCategory] = (0, import_react.useState)("inktank");
	const [model, setModel] = (0, import_react.useState)("");
	const [qty, setQty] = (0, import_react.useState)(1);
	const [entryDate, setEntryDate] = (0, import_react.useState)(null);
	const [pendingDelete, setPendingDelete] = (0, import_react.useState)(null);
	const active = anchor ?? today;
	const writeDate = mode === "day" ? active : entryDate ?? today;
	const periodSales = (0, import_react.useMemo)(() => {
		if (!active) return [];
		return sales.filter((sale) => sale.storeId === storeId && inPeriod(sale.date, mode, active));
	}, [
		sales,
		storeId,
		active,
		mode
	]);
	const periodRivals = (0, import_react.useMemo)(() => {
		if (!active) return [];
		return scopeItems(rivals, storeId, false).filter((rival) => inPeriod(rival.date, mode, active)).sort((a, b) => b.date.localeCompare(a.date) || b.at - a.at);
	}, [
		rivals,
		storeId,
		active,
		mode
	]);
	const brother = categoryTotals(periodSales);
	const brotherTotal = sumQty(periodSales);
	const matrix = brandMatrix(periodRivals);
	const rivalTotal = matrix.epson.total + matrix.canon.total + matrix.hp.total;
	const chart = [
		{
			label: "Brother",
			qty: brotherTotal
		},
		{
			label: "Epson",
			qty: matrix.epson.total
		},
		{
			label: "Canon",
			qty: matrix.canon.total
		},
		{
			label: "HP",
			qty: matrix.hp.total
		}
	];
	const mix = [
		{
			...MIX[0],
			value: brotherTotal
		},
		{
			...MIX[1],
			value: matrix.epson.total
		},
		{
			...MIX[2],
			value: matrix.canon.total
		},
		{
			...MIX[3],
			value: matrix.hp.total
		}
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
			qty
		});
		toast(result.merged ? `${name} jadi ${result.qty} pcs` : `${name} tercatat, ${qty} pcs`);
		setQty(1);
		setModel("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
				label: "Periode saingan",
				value: mode,
				onChange: setMode,
				options: [{
					id: "day",
					label: "Hari"
				}, {
					id: "month",
					label: "Bulan"
				}]
			}),
			active && today ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateBar, {
				mode,
				value: active,
				today,
				onChange: setAnchor
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-11 rounded-md bg-surface" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3 rounded-xl bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold",
						children: "Catat yang laku di saingan"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
						label: "Merek",
						value: brand,
						onChange: setBrand,
						options: BRANDS
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
						label: "Kategori saingan",
						value: category,
						onChange: setCategory,
						options: CATEGORIES
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: model,
						onChange: (event) => setModel(event.target.value),
						placeholder: "Tipe, opsional. Contoh L3250",
						"aria-label": "Tipe saingan",
						maxLength: 48,
						className: fieldClass
					}),
					mode === "month" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium text-muted",
							children: "Tanggal laku"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							value: writeDate ?? "",
							onChange: (event) => {
								if (event.target.value) setEntryDate(event.target.value);
							},
							className: fieldClass
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QtyStepper, {
						value: qty,
						onChange: setQty
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
						disabled: !brand || !writeDate,
						onClick: save,
						children: "Catat saingan"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold",
					children: "Bandingan pcs"
				}), mixTotal === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Belum ada angka Brother maupun saingan pada periode ini."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-3 overflow-hidden rounded-sm bg-raised",
						children: mix.map((part) => part.value > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: part.className,
							style: { width: `${part.value / mixTotal * 100}%` }
						}, part.key) : null)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1",
						children: mix.map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-2 rounded-sm ${part.className}` }), part.label]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular-nums",
								children: [part.value, mixTotal ? ` · ${Math.round(part.value / mixTotal * 100)}%` : ""]
							})]
						}, part.key))
					}),
					visible && mixTotal > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-48 rounded-xl bg-raised" }),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QtyBars, {
							data: chart,
							varied: true
						})
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-xl bg-surface",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-4 gap-2 border-b border-line px-4 py-2 text-xs text-subtle",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Merek" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-right",
										children: "Tank"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-right",
										children: "Scan"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-right",
										children: "Laser"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								name: "Brother",
								tank: brother.inktank,
								scan: brother.scanner,
								laser: brother.laser,
								strong: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								name: "Epson",
								tank: matrix.epson.inktank,
								scan: matrix.epson.scanner,
								laser: matrix.epson.laser
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								name: "Canon",
								tank: matrix.canon.inktank,
								scan: matrix.canon.scanner,
								laser: matrix.canon.laser
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								name: "HP",
								tank: matrix.hp.inktank,
								scan: matrix.hp.scanner,
								laser: matrix.hp.laser
							})
						]
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-semibold",
					children: "Catatan saingan"
				}), periodRivals.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Belum ada catatan Epson, Canon, atau HP pada periode ini."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "overflow-hidden rounded-xl bg-surface",
					children: periodRivals.map((rival) => {
						const title = rival.model ? `${BRAND_LABEL[rival.brand]} ${rival.model}` : BRAND_LABEL[rival.brand];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-b border-line px-4 py-2 last:border-b-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm font-semibold",
										children: title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-subtle",
										children: [CATEGORY_LABEL[rival.category], mode === "month" ? ` · ${shortDate(rival.date)}` : ""]
									})]
								}), pendingDelete === rival.id ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniQty, {
									value: rival.qty,
									onChange: (next) => setRivalQty(rival.id, next)
								})]
							}), pendingDelete === rival.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-11 px-3 text-sm text-muted",
									onClick: () => setPendingDelete(null),
									children: "Batal"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-11 px-3 text-sm font-semibold",
									onClick: () => {
										removeRival(rival.id);
										setPendingDelete(null);
										toast("Catatan saingan dihapus");
									},
									children: "Hapus"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "h-11 text-sm text-subtle",
									onClick: () => setPendingDelete(rival.id),
									children: "Hapus"
								})
							})]
						}, rival.id);
					})
				})]
			})
		]
	});
}
function Row({ name, tank, scan, laser, strong = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: strong ? "grid grid-cols-4 gap-2 border-b border-line px-4 py-3 text-sm font-semibold" : "grid grid-cols-4 gap-2 border-b border-line px-4 py-3 text-sm last:border-b-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: name }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-right tabular-nums",
				children: tank
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-right tabular-nums",
				children: scan
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-right tabular-nums",
				children: laser
			})
		]
	});
}
var TABS = [
	{
		id: "catat",
		label: "Catat",
		icon: PenLine
	},
	{
		id: "rekap",
		label: "Rekap",
		icon: LayoutList
	},
	{
		id: "saingan",
		label: "Saingan",
		icon: Scale
	},
	{
		id: "analisis",
		label: "Analisis",
		icon: ScanSearch
	}
];
function LakuApp() {
	const [today, setToday] = (0, import_react.useState)(null);
	const storeId = useSales((state) => state.storeId);
	const setStoreId = useSales((state) => state.setStoreId);
	const tab = useSales((state) => state.tab);
	const setTab = useSales((state) => state.setTab);
	(0, import_react.useEffect)(() => {
		setToday(todayISO());
		useSales.persist.rehydrate();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto w-full max-w-lg px-4 pb-28",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "safe-top sticky top-0 z-10 -mx-4 border-b border-line bg-background px-4 pb-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-xl font-semibold tracking-tight",
							children: "Laku"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-subtle",
							children: "Promotor Brother"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, {
						label: "Toko yang dijaga",
						value: storeId,
						onChange: setStoreId,
						options: STORES.map((store) => ({
							id: store.id,
							label: store.short
						}))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: storeById(storeId).name
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: tab === "catat" ? "tab-in" : "hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Catat, { today })
					}),
					tab === "rekap" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "tab-in",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rekap, { today })
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: tab === "saingan" ? "tab-in" : "hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Saingan, {
							today,
							visible: tab === "saingan"
						})
					}),
					tab === "analisis" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "tab-in",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Analisis, { today })
					}) : null
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "dock pointer-events-none fixed inset-x-0 bottom-0 z-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "pointer-events-auto mx-auto grid w-full max-w-lg grid-cols-4 border-t border-line bg-background",
				"aria-label": "Bagian",
				children: TABS.map((item) => {
					const Icon = item.icon;
					const on = tab === item.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-current": on ? "page" : void 0,
						onClick: () => setTab(item.id),
						className: cn("relative flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium", on ? "text-foreground" : "text-subtle"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("absolute inset-x-5 top-0 h-px", on ? "bg-accent" : "bg-transparent") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-5",
								strokeWidth: 1.75
							}),
							item.label
						]
					}, item.id);
				})
			})
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LakuApp, {});
}
//#endregion
export { Home as component, routes_BZmP6kEX_exports as t };
