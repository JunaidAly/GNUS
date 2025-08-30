import React from "react";
import { ACCENTS } from "./accents";
import TexturedButton from "./TexturedButton";
import { texturedChipStyle } from "./styles";


function Icon({ type, color = "#fff", size = 26 }) {
const common = {
width: size,
height: size,
viewBox: "0 0 24 24",
fill: "none",
xmlns: "http://www.w3.org/2000/svg",
stroke: color,
strokeWidth: 1.8,
strokeLinecap: "round",
strokeLinejoin: "round",
};
switch (type) {
case "bolt":
return (
<svg {...common}><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" /></svg>
);
case "trend":
return (
<svg {...common}><path d="M3 3v18h18" /><path d="M7 14l4-4 3 3 5-5" /></svg>
);
case "support":
return (
<svg {...common}>
<circle cx="12" cy="12" r="9" />
<path d="M7 12h-2a1 1 0 0 0-1 1v1a3 3 0 0 0 3 3h2" />
<path d="M17 12h2a1 1 0 0 1 1 1v1a3 3 0 0 1-3 3h-2" />
<path d="M12 6v6l4 2" />
</svg>
);
case "plug":
return (
<svg {...common}>
<path d="M9 7V3M15 7V3M7 11h10M12 11v10" />
<path d="M8 15h8a2 2 0 0 0 2-2v-2H6v2a2 2 0 0 0 2 2z" />
</svg>
);
case "chart":
return (
<svg {...common}>
<rect x="3" y="11" width="4" height="9" rx="1" />
<rect x="10" y="7" width="4" height="13" rx="1" />
<rect x="17" y="3" width="4" height="17" rx="1" />
</svg>
);
case "dollar":
return (
<svg {...common}>
<path d="M12 1v22" />
<path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
</svg>
);
default:
return null;
}
}

export default function DualProposition() {
const businessAccent = ACCENTS.business.color;
const developerAccent = ACCENTS.developer.color;

return (
<section className="max-w-7xl mx-auto px-4 py-16">
<div className="grid md:grid-cols-2 gap-8">
{/* For Businesses */}
<div className="rounded-3xl p-8 border border-white/10 bg-white/[0.02]">
<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4" style={texturedChipStyle(businessAccent)}>
<Icon type="bolt" color={businessAccent} size={16} />
<span className="text-sm font-medium" style={{ color: businessAccent }}>For Businesses</span>
</div>
<h3 className="text-2xl font-semibold mb-4 text-white">Affordable AI Compute On-Demand</h3>
<p className="text-white/80 mb-6">
Access distributed GPU power for AI workloads at a fraction of traditional cloud costs. 
Scale instantly, pay only for what you use.
</p>
<div className="space-y-3 mb-6">
<div className="flex items-start gap-3">
<Icon type="trend" color={businessAccent} size={20} />
<div>
<div className="font-medium">70% Cost Reduction</div>
<div className="text-sm text-white/60">Compared to traditional cloud providers</div>
</div>
</div>
<div className="flex items-start gap-3">
<Icon type="support" color={businessAccent} size={20} />
<div>
<div className="font-medium">24/7 Support</div>
<div className="text-sm text-white/60">Enterprise-grade reliability and assistance</div>
</div>
</div>
</div>
<TexturedButton color={businessAccent} href="#">
Get Started <span aria-hidden="true">→</span>
</TexturedButton>
</div>

{/* For Developers */}
<div className="rounded-3xl p-8 border border-white/10 bg-white/[0.02]">
<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4" style={texturedChipStyle(developerAccent)}>
<Icon type="plug" color={developerAccent} size={16} />
<span className="text-sm font-medium" style={{ color: developerAccent }}>For Developers</span>
</div>
<h3 className="text-2xl font-semibold mb-4 text-white">Monetize Your Users' Idle Resources</h3>
<p className="text-white/80 mb-6">
Integrate our SDK and earn revenue from your users' unused computing power. 
Simple integration, transparent earnings.
</p>
<div className="space-y-3 mb-6">
<div className="flex items-start gap-3">
<Icon type="dollar" color={developerAccent} size={20} />
<div>
<div className="font-medium">New Revenue Stream</div>
<div className="text-sm text-white/60">Earn from every active user</div>
</div>
</div>
<div className="flex items-start gap-3">
<Icon type="bolt" color={developerAccent} size={20} />
<div>
<div className="font-medium">30-Minute Integration</div>
<div className="text-sm text-white/60">Quick setup with our lightweight SDK</div>
</div>
</div>
</div>
<TexturedButton color={developerAccent} href="#">
View Documentation <span aria-hidden="true">→</span>
</TexturedButton>
</div>
</div>
</section>
);
}