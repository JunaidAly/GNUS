import React from "react";
import { ACCENTS } from "./accents";


export default function AccentSwitcher({ accent, setAccent }) {
return (
<div className="flex items-center gap-2">
{Object.values(ACCENTS).map((opt) => (
<button
key={opt.key}
onClick={() => setAccent(opt)}
className={`px-3 py-1.5 rounded-full text-sm border transition hover:opacity-90 focus:outline-none ${
accent.key === opt.key ? `border-transparent text-white` : `border-white/20 text-white`
}`}
style={{ background: accent.key === opt.key ? opt.color : "transparent" }}
aria-pressed={accent.key === opt.key}
>
{opt.name}
</button>
))}
</div>
);
}