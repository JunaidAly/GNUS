import React from "react";
import GnusLogo from "./GnusLogo";
import AccentSwitcher from "./AccentSwitcher";


export default function Nav({ accent, setAccent }) {
return (
<header className="relative z-20 bg-black/50 border-b border-white/10">
<div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
<div className="flex items-center gap-3">
<GnusLogo size={32} />
<span className="font-semibold tracking-wide">GNUS</span>
</div>
<nav className="hidden md:flex items-center gap-6 text-sm text-white/80" aria-label="Primary">
<a href="#how" className="hover:text-white">How it works</a>
<a href="#business" className="hover:text-white">Businesses</a>
<a href="#dev" className="hover:text-white">Developers</a>
<a href="#ecosystem" className="hover:text-white">Ecosystem</a>
<a href="#news" className="hover:text-white">What’s New</a>
<a href="#team" className="hover:text-white">Team</a>
<a href="#docs" className="hover:text-white">Docs</a>
</nav>
<div className="flex items-center gap-3">
<AccentSwitcher accent={accent} setAccent={setAccent} />
<a href="#cta" className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-sm">
Start Building
</a>
</div>
</div>
</header>
);
}