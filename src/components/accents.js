// Accent theme tokens
export const ACCENTS = {
business: { key: "business", name: "Businesses", color: "#18AEF0" }, // teal‑blue
developer: { key: "developer", name: "Developers", color: "#36EDB5" }, // teal‑green
crypto: { key: "crypto", name: "Crypto / Web3", color: "#A66CFF" }, // violet
};


// Optional: dev-time sanity check (no-op in SSR)
if (typeof window !== "undefined") {
// Non-breaking assertion
try {
console.assert(
ACCENTS.business && ACCENTS.developer && ACCENTS.crypto,
"ACCENTS map is missing keys"
);
} catch {}
}