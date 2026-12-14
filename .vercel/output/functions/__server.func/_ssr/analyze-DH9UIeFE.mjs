import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/analyze-DH9UIeFE.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var SYSTEM = `Kamu analis lantai untuk promotor Brother di toko komputer Indonesia.
Pakai hanya angka yang diberikan. Jangan mengarang tipe, merek, atau jumlah.
Bahasa Indonesia, kalimat pendek, nada rekan kerja yang jujur.
Format persis empat bagian, heading seperti ini:
## Ringkasan
## Yang laris
## Saingan
## Saran jaga toko
Jika saingan kosong, tulis bahwa catatan Epson, Canon, dan HP belum ada.
Maksimal 180 kata. Jangan pakai emoji.`;
function textOf(content) {
	if (typeof content === "string") return content.trim();
	if (!Array.isArray(content)) return "";
	return content.map((part) => {
		if (typeof part === "string") return part;
		if (part && typeof part === "object" && "text" in part) return String(part.text);
		return "";
	}).join("").trim();
}
async function complete(apiKey, ringkasan) {
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			temperature: .3,
			max_tokens: 500,
			messages: [{
				role: "system",
				content: SYSTEM
			}, {
				role: "user",
				content: ringkasan
			}]
		}),
		signal: AbortSignal.timeout(25e3)
	});
	if (!res.ok) return {
		ok: false,
		status: res.status
	};
	const text = textOf((await res.json()).choices?.[0]?.message?.content).slice(0, 4e3);
	if (!text) return {
		ok: false,
		status: 502
	};
	return {
		ok: true,
		text
	};
}
var analyzeSales_createServerFn_handler = createServerRpc({
	id: "756c319999e4438d9a6a6d9c55f18b06c315440611c555d6d1cd99f39071a345",
	name: "analyzeSales",
	filename: "src/lib/analyze.ts"
}, (opts) => analyzeSales.__executeServer(opts));
var analyzeSales = createServerFn({ method: "POST" }).validator((input) => {
	if (!input || typeof input !== "object") throw new Error("Data tidak valid");
	const ringkasan = input.ringkasan;
	if (typeof ringkasan !== "string" || ringkasan.length < 8 || ringkasan.length > 12e3) throw new Error("Ringkasan tidak valid");
	return { ringkasan };
}).handler(analyzeSales_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "Analisis belum tersedia di lingkungan ini."
	};
	try {
		let result = await complete(apiKey, data.ringkasan);
		if (!result.ok && (result.status === 429 || result.status >= 500)) result = await complete(apiKey, data.ringkasan);
		if (!result.ok) {
			console.error("xai analyze", result.status);
			return {
				ok: false,
				error: "Analisis sedang tidak bisa dihubungi. Coba lagi sebentar."
			};
		}
		return {
			ok: true,
			text: result.text
		};
	} catch (error) {
		console.error("xai analyze", error);
		return {
			ok: false,
			error: "Analisis sedang tidak bisa dihubungi. Coba lagi sebentar."
		};
	}
});
//#endregion
export { analyzeSales_createServerFn_handler };
