import React from "react";
import { ACCENTS } from "./accents";
import { texturedUnderlineStyle } from "./styles";


function LogoWrap({ children }) {
const violet = ACCENTS.crypto.color;
return (
<div
className="h-14 flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] px-4 relative overflow-hidden"
style={{
backgroundImage: `
radial-gradient(1px 1px at 10% 15%, rgba(24,174,240,0.50) 0, transparent 1.6px),
radial-gradient(1px 1px at 18% 22%, rgba(24,174,240,0.45) 0, transparent 1.6px),
radial-gradient(1px 1px at 28% 35%, rgba(54,237,181,0.45) 0, transparent 1.6px),
radial-gradient(1px 1px at 35% 12%, rgba(24,174,240,0.40) 0, transparent 1.6px),
radial-gradient(1px 1px at 45% 30%, rgba(54,237,181,0.40) 0, transparent 1.6px),
radial-gradient(1px 1px at 60% 22%, rgba(24,174,240,0.42) 0, transparent 1.6px),
radial-gradient(1px 1px at 68% 65%, rgba(54,237,181,0.50) 0, transparent 1.6px),
radial-gradient(1px 1px at 76% 40%, rgba(24,174,240,0.44) 0, transparent 1.6px),
radial-gradient(1px 1px at 86% 46%, rgba(54,237,181,0.46) 0, transparent 1.6px),
radial-gradient(1px 1px at 90% 75%, rgba(24,174,240,0.38) 0, transparent 1.6px)
`,
filter: "saturate(92%) brightness(98%)",
}}
>
<div className="opacity-95" style={{ color: violet }}>{children}</div>
</div>
);
}


const Bandcamp = () => (
<svg viewBox="0 0 140 32" width="140" height="32" fill="currentColor" aria-label="Bandcamp logo">
<polygon points="0,24 72,24 88,8 16,8" />
<text x="96" y="23" fontSize="18" fontFamily="Inter, system-ui, -apple-system" fontWeight="700" fill="currentColor">bc</text>
</svg>
);


const Ditto = () => (
<svg viewBox="0 0 140 32" width="140" height="32" fill="currentColor" aria-label="Ditto logo">
<text x="10" y="23" fontSize="18" fontFamily="Inter, system-ui, -apple-system" fontWeight="700" letterSpacing="0.5" fill="currentColor">ditto</text>
</svg>
);


const AlphaGrowth = () => (
<svg viewBox="0 0 160 32" width="160" height="32" fill="currentColor" aria-label="Alpha Growth logo">
<text x="0" y="23" fontSize="18" fontFamily="Inter, system-ui, -apple-system" fontWeight="700" fill="currentColor">alpha growth</text>
</svg>
);


const Graffiti = () => (
<svg viewBox="0 0 160 32" width="160" height="32" fill="currentColor" aria-label="Graffiti Entertainment logo">
<text x="0" y="23" fontSize="18" fontFamily="Inter, system-ui, -apple-system" fontWeight="700" fill="currentColor">Graffiti</text>
</svg>
);


export default function ClientsPartners() {
return (
<section id="clients" className="max-w-7xl mx-auto px-4 py-16">
<h2 className="text-3xl font-semibold text-white">Clients and Partners</h2>
<div className="mt-2 h-1.5 w-24 rounded" style={texturedUnderlineStyle(ACCENTS.business.color)} />
<p className="text-white/80 mt-2">Trusted by 200+ companies worldwide.</p>
<div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 items-center">
<LogoWrap><Bandcamp /></LogoWrap>
<LogoWrap><Ditto /></LogoWrap>
<LogoWrap><AlphaGrowth /></LogoWrap>
<LogoWrap><Graffiti /></LogoWrap>
</div>
</section>
);
}