import React from "react";
import { texturedButtonStyle } from "./styles";


export default function TexturedButton({ color, href = "#", className = "", children }) {
return (
<a
href={href}
className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-black font-medium shadow-lg ${className}`}
style={texturedButtonStyle(color)}
>
{children}
</a>
);
}