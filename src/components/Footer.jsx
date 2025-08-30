import React from "react";
import GnusLogo from "./GnusLogo";


export default function Footer() {
return (
<footer className="border-t border-white/10 mt-16">
<div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6 text-sm">
<div>
<div className="flex items-center gap-2">
<GnusLogo size={50} />
<span className="font-semibold mb-3 text-white leading-none">GNUS.AI</span>
</div>
<p className="text-white/70 mt-2">Decentralized GPU network for affordable AI compute.</p>
</div>
<div className="grid grid-cols-2 gap-6">
<div className="space-y-2">
<div className="font-medium text-white">Product</div>
<a href="#how" className="block text-white/70 hover:text-white">How it works</a>
<a href="#business" className="block text-white/70 hover:text-white">Businesses</a>
<a href="#dev" className="block text-white/70 hover:text-white">Developers</a>
</div>
<div className="space-y-2">
<div className="font-medium text-white">Company</div>
<a href="#ecosystem" className="block text-white/70 hover:text-white">Ecosystem</a>
<a href="#" className="block text-white/70 hover:text-white">Blog</a>
<a href="#" className="block text-white/70 hover:text-white">Contact</a>
</div>
</div>
<div className="text-white/60">
<div>© {new Date().getFullYear()} GNUS. All rights reserved.</div>
<div className="mt-2 flex gap-4">
<a href="#" className="hover:text-white">Terms</a>
<a href="#" className="hover:text-white">Privacy</a>
<a href="#" className="hover:text-white">Security</a>
</div>
</div>
</div>
</footer>
);
}