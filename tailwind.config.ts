import type { Config } from "tailwindcss";
export default { content:["./src/**/*.{ts,tsx}"], theme:{extend:{colors:{wine:"#641525",ink:"#241417",gold:"#C79A3B",cream:"#F8F3E8",muted:"#756A63"},fontFamily:{display:["var(--font-display)"],body:["var(--font-body)"],kannada:["var(--font-kannada)"]}}}, plugins:[] } satisfies Config;
