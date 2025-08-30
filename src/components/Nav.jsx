import React, { useState } from "react";
import GnusLogo from "./GnusLogo";
import AccentSwitcher from "./AccentSwitcher";

export default function Nav({ accent, setAccent }) {
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

const toggleMobileMenu = () => {
setIsMobileMenuOpen(!isMobileMenuOpen);
};

return (
<header className="relative z-20 bg-black/50 border-b border-white/10">
<div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
<div className="flex items-center mt-3 gap-3">
<GnusLogo size={50} />
<span className="font-semibold mb-3 tracking-wide text-white leading-none">GNUS.AI</span>
</div>

{/* Desktop Navigation */}
<nav className="hidden md:flex items-center gap-6 text-sm text-white/80" aria-label="Primary">
<a href="#how" className="hover:text-white transition-colors">How It Works</a>
<a href="#business" className="hover:text-white transition-colors">Businesses</a>
<a href="#dev" className="hover:text-white transition-colors">Developers</a>
<a href="#ecosystem" className="hover:text-white transition-colors">Ecosystem</a>
<a href="#news" className="hover:text-white transition-colors">What's New</a>
<a href="#team" className="hover:text-white transition-colors">Team</a>
<a href="#docs" className="hover:text-white transition-colors">Docs</a>
</nav>

<div className="flex items-center gap-3">
<AccentSwitcher accent={accent} setAccent={setAccent} />
<a href="#cta" className="hidden md:inline-flex px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-sm transition-colors">
Start Building
</a>

{/* Mobile Menu Button */}
<button
onClick={toggleMobileMenu}
className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
aria-label="Toggle mobile menu"
>
<svg
className="w-6 h-6"
fill="none"
stroke="currentColor"
viewBox="0 0 24 24"
>
{isMobileMenuOpen ? (
<path
strokeLinecap="round"
strokeLinejoin="round"
strokeWidth={2}
d="M6 18L18 6M6 6l12 12"
/>
) : (
<path
strokeLinecap="round"
strokeLinejoin="round"
strokeWidth={2}
d="M4 6h16M4 12h16M4 18h16"
/>
)}
</svg>
</button>
</div>
</div>

{/* Mobile Navigation Menu - Fixed positioning */}
{isMobileMenuOpen && (
<div className="md:hidden fixed inset-0 top-16 z-50 bg-black/95">
<div className="flex flex-col h-full">
<div className="px-4 py-6 space-y-4">
<nav className="flex flex-col space-y-4 text-sm text-white/80" aria-label="Mobile navigation">
<a href="#how" className="hover:text-white transition-colors py-3 px-4 rounded-lg hover:bg-white/10" onClick={() => setIsMobileMenuOpen(false)}>How It Works</a>
<a href="#business" className="hover:text-white transition-colors py-3 px-4 rounded-lg hover:bg-white/10" onClick={() => setIsMobileMenuOpen(false)}>Businesses</a>
<a href="#dev" className="hover:text-white transition-colors py-3 px-4 rounded-lg hover:bg-white/10" onClick={() => setIsMobileMenuOpen(false)}>Developers</a>
<a href="#ecosystem" className="hover:text-white transition-colors py-3 px-4 rounded-lg hover:bg-white/10" onClick={() => setIsMobileMenuOpen(false)}>Ecosystem</a>
<a href="#news" className="hover:text-white transition-colors py-3 px-4 rounded-lg hover:bg-white/10" onClick={() => setIsMobileMenuOpen(false)}>What's New</a>
<a href="#team" className="hover:text-white transition-colors py-3 px-4 rounded-lg hover:bg-white/10" onClick={() => setIsMobileMenuOpen(false)}>Team</a>
<a href="#docs" className="hover:text-white transition-colors py-3 px-4 rounded-lg hover:bg-white/10" onClick={() => setIsMobileMenuOpen(false)}>Docs</a>
</nav>
<div className="pt-6 border-t border-white/10">
<a href="#cta" className="block w-full text-center px-4 py-4 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-sm transition-colors font-medium" onClick={() => setIsMobileMenuOpen(false)}>
Start Building
</a>
</div>
</div>
</div>
</div>
)}
</header>
);
}