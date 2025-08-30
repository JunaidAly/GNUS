import React, { useId } from "react";

export default function GnusLogo({ size = 32 }) {
const gid = useId();
return (
<svg
width={size}
height={size}
viewBox="0 0 64 64"
fill="none"
xmlns="http://www.w3.org/2000/svg"
aria-label="GNUS logo"
role="img"
>
<defs>
<linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stopColor="#36EDB5" />
<stop offset="50%" stopColor="#18AEF0" />
<stop offset="100%" stopColor="#A66CFF" />
</linearGradient>
</defs>
{/* Head silhouette */}
<path
d="M32 8c-8 0-16 6-16 16 0 8 6 16 16 16s16-8 16-16c0-10-8-16-16-16z"
fill={`url(#${gid})`}
/>
{/* Brain network structure */}
<g stroke="#000" strokeWidth="1" opacity="0.8">
{/* Main network lines */}
<path d="M24 20l4-2 4 2 4-2 4 2" />
<path d="M24 24l4-2 4 2 4-2 4 2" />
<path d="M24 28l4-2 4 2 4-2 4 2" />
<path d="M24 32l4-2 4 2 4-2 4 2" />
{/* Vertical connections */}
<path d="M28 18v8" />
<path d="M36 18v8" />
{/* Network nodes */}
<circle cx="28" cy="18" r="1.5" fill="#000" />
<circle cx="36" cy="18" r="1.5" fill="#000" />
<circle cx="28" cy="26" r="1.5" fill="#000" />
<circle cx="36" cy="26" r="1.5" fill="#000" />
<circle cx="28" cy="34" r="1.5" fill="#000" />
<circle cx="36" cy="34" r="1.5" fill="#000" />
</g>
</svg>
);
}