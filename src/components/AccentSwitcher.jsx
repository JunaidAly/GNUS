import React from "react";
import { ACCENTS } from "./accents";


export default function AccentSwitcher({ accent, setAccent }) {
return (
<div className="flex items-center gap-1 sm:gap-2">
{Object.values(ACCENTS).map((opt) => (
<button
key={opt.key}
onClick={() => setAccent(opt)}
className={`px-2 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm border transition hover:opacity-90 focus:outline-none ${
accent.key === opt.key ? `border-transparent text-white` : `border-white/20 text-white`
}`}
style={{ background: accent.key === opt.key ? opt.color : "transparent" }}
aria-pressed={accent.key === opt.key}
>
<span className="hidden sm:inline">{opt.name}</span>
<span className="sm:hidden">
{opt.key === 'business' ? 'Biz' : 
 opt.key === 'developer' ? 'Dev' : 
 opt.key === 'crypto' ? 'Web3' : opt.name}
</span>
</button>
))}
</div>
);
}