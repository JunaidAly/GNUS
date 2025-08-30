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
<rect x="2" y="2" width="60" height="60" rx="14" fill={`url(#${gid})`} opacity="0.25" />
<circle cx="32" cy="32" r="16" stroke="#FFFFFF" strokeWidth="2" opacity="0.9" />
<path d="M20 36c6-10 18-10 24 0" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
<circle cx="26" cy="28" r="2" fill="#FFFFFF" />
<circle cx="38" cy="28" r="2" fill="#FFFFFF" />
</svg>
);
}