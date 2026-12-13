import React from "react";

/** Shared macOS squircle wrapper for Knolling Apps */
function AppSquircle({
  bg,
  children,
}: {
  bg: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-[18px] border-2 border-[#141414] shadow-[inset_0_2px_2px_rgba(255,255,255,0.35),0_4px_0_#141414]"
      style={{ background: bg }}
    >
      {children}
      <div className="pointer-events-none absolute inset-x-1 top-0.5 h-3 rounded-full bg-white/15" />
    </div>
  );
}

/* ==================== KNOLLING APP SQUIRCLE ICONS ==================== */

export function AppVSCode() {
  return (
    <AppSquircle bg="linear-gradient(180deg,#1F2937,#0F172A)">
      <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none">
        <path d="M25 5 11 18.5l4 3.5L25 12v14l-10-9.5-4 3.5L25 31l6-3V8l-6-3Z" fill="#3B82F6" />
        <path d="M25 5v26l6-3V8l-6-3Z" fill="#60A5FA" />
        <path d="M6 13.5 11 18l-5 4.5-2-1.5v-6l2-1.5Z" fill="#2563EB" />
      </svg>
    </AppSquircle>
  );
}

export function AppGitHub() {
  return (
    <AppSquircle bg="linear-gradient(180deg,#262626,#141414)">
      <svg viewBox="0 0 24 24" className="h-9 w-9 fill-white">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
      </svg>
    </AppSquircle>
  );
}

export function AppNextJs() {
  return (
    <AppSquircle bg="linear-gradient(180deg,#1F1F1F,#0A0A0A)">
      <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none">
        <circle cx="18" cy="18" r="12" stroke="#FFFFFF" strokeWidth="1.8" />
        <path d="M13 24V12l12.5 14.5M23 12v7" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </AppSquircle>
  );
}

export function AppTypeScript() {
  return (
    <AppSquircle bg="linear-gradient(180deg,#3B82F6,#2563EB)">
      <span className="font-display text-2xl font-extrabold tracking-tight text-white">TS</span>
    </AppSquircle>
  );
}

export function AppOllama() {
  return (
    <AppSquircle bg="linear-gradient(180deg,#FFFFFF,#F2F2F0)">
      <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none" stroke="#141414" strokeWidth="2">
        <path d="M12 27v-5c-2.5-1.5-3.5-4.5-2.5-8 .5-2.5 0-6 1.5-7.5 1.2-1 2.5.8 3 2.5.8-.3 2.2-.5 4-.5s3.2.2 4 .5c.5-1.7 1.8-3.5 3-2.5 1.5 1.5 1 5 1.5 7.5 1 3.5 0 6.5-2.5 8v5" strokeLinecap="round" />
        <circle cx="15" cy="16" r="1.2" fill="#141414" />
        <circle cx="21" cy="16" r="1.2" fill="#141414" />
        <path d="M16.5 19.5c1 .8 2 .8 3 0" strokeLinecap="round" />
      </svg>
    </AppSquircle>
  );
}

export function AppThreeJs() {
  return (
    <AppSquircle bg="linear-gradient(180deg,#2D4AFF,#1F3DFF)">
      <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round">
        <polygon points="18,6 30,28 6,28" />
        <polygon points="18,13 24,24 12,24" />
        <line x1="18" y1="6" x2="18" y2="13" />
      </svg>
    </AppSquircle>
  );
}

export function AppVercel() {
  return (
    <AppSquircle bg="linear-gradient(180deg,#1F1F1F,#050505)">
      <svg viewBox="0 0 36 36" className="h-8 w-8">
        <polygon points="18,7 30,27 6,27" fill="#FFFFFF" />
      </svg>
    </AppSquircle>
  );
}

export function AppWispr() {
  return (
    <AppSquircle bg="linear-gradient(180deg,#6366F1,#4338CA)">
      <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round">
        <line x1="9" y1="15" x2="9" y2="21" />
        <line x1="15" y1="10" x2="15" y2="26" />
        <line x1="21" y1="12" x2="21" y2="24" />
        <line x1="27" y1="16" x2="27" y2="20" />
      </svg>
    </AppSquircle>
  );
}

export function AppFigma() {
  return (
    <AppSquircle bg="linear-gradient(180deg,#2B2B30,#18181B)">
      <svg viewBox="0 0 36 36" className="h-8 w-8">
        <path d="M14 6h4v7h-4a3.5 3.5 0 0 1 0-7Z" fill="#F24E1E" />
        <path d="M18 6h4a3.5 3.5 0 0 1 0 7h-4V6Z" fill="#FF7262" />
        <path d="M14 13h4v7h-4a3.5 3.5 0 0 1 0-7Z" fill="#A259FF" />
        <circle cx="21.5" cy="16.5" r="3.5" fill="#1ABCFE" />
        <path d="M14 20h4v3.5a3.5 3.5 0 1 1-4-3.5Z" fill="#0ACF83" />
      </svg>
    </AppSquircle>
  );
}

export function AppShopify() {
  return (
    <AppSquircle bg="linear-gradient(180deg,#2FBF65,#1AA451)">
      <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none">
        <path d="M10 12h16l2 17H8l2-17Z" fill="#FFFFFF" stroke="#141414" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M14 12a4 4 0 0 1 8 0" stroke="#141414" strokeWidth="1.8" />
        <text x="18" y="24" textAnchor="middle" fill="#1AA451" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          S
        </text>
      </svg>
    </AppSquircle>
  );
}

export function AppEclipse() {
  return (
    <AppSquircle bg="linear-gradient(180deg,#3C2E7E,#22194D)">
      <svg viewBox="0 0 36 36" className="h-9 w-9">
        <circle cx="19" cy="18" r="10" fill="#F7941E" />
        <circle cx="21" cy="18" r="8.5" fill="#2C2255" />
        <rect x="8" y="15.5" width="18" height="1.5" fill="#FFFFFF" opacity="0.85" />
        <rect x="8" y="19" width="18" height="1.5" fill="#FFFFFF" opacity="0.85" />
      </svg>
    </AppSquircle>
  );
}

export function AppTerminal() {
  return (
    <AppSquircle bg="linear-gradient(180deg,#27272A,#09090B)">
      <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none">
        <path d="M10 12l6 6-6 6" stroke="#2FBF65" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="18" y1="24" x2="26" y2="24" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    </AppSquircle>
  );
}

/* ==================== KNOLLING DESK ITEM ILLUSTRATIONS ==================== */

export function ItemBlackShirt() {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-[0_3px_0_rgba(20,20,20,0.18)]" fill="none">
      <path
        d="M21 12c3 4 19 4 22 0l12 7-4 11-6-3v25H19V27l-6 3-4-11 12-7Z"
        fill="#1F1F23"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M25 14c3 3.5 11 3.5 14 0" stroke="#8C8C87" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ItemSunglasses() {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-[0_3px_0_rgba(20,20,20,0.18)]" fill="none">
      <path d="M8 29h48" stroke="#141414" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="9" y="26" width="20" height="14" rx="5" fill="#1F3DFF" stroke="#141414" strokeWidth="2.2" />
      <rect x="35" y="26" width="20" height="14" rx="5" fill="#1F3DFF" stroke="#141414" strokeWidth="2.2" />
      <path d="M13 30l4 6M39 30l4 6" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ItemMacBook() {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-[0_3px_0_rgba(20,20,20,0.18)]" fill="none">
      <rect x="12" y="14" width="40" height="26" rx="4" fill="#141414" stroke="#141414" strokeWidth="2" />
      <rect x="15" y="17" width="34" height="20" rx="2" fill="#2B4BFF" />
      <path d="M6 42h52l-3 5H9l-3-5Z" fill="#D9DCE1" stroke="#141414" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="32" cy="27" r="4" fill="#FFFFFF" fillOpacity="0.85" />
    </svg>
  );
}

export function ItemSkateboard() {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-[0_3px_0_rgba(20,20,20,0.18)]" fill="none">
      <rect x="8" y="25" width="48" height="12" rx="6" fill="#FFBD2E" stroke="#141414" strokeWidth="2.2" />
      <circle cx="19" cy="41" r="4.5" fill="#1F3DFF" stroke="#141414" strokeWidth="2" />
      <circle cx="45" cy="41" r="4.5" fill="#1F3DFF" stroke="#141414" strokeWidth="2" />
      <path d="M22 31h20" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ItemCoffee() {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-[0_3px_0_rgba(20,20,20,0.18)]" fill="none">
      <path d="M16 24h26v20a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V24Z" fill="#FFFFFF" stroke="#141414" strokeWidth="2.2" />
      <path d="M42 28h5a5 5 0 0 1 0 10h-5" stroke="#141414" strokeWidth="2.2" />
      <ellipse cx="29" cy="24" rx="13" ry="3.5" fill="#6F4E37" stroke="#141414" strokeWidth="2" />
      <path d="M24 14c0 3 2 3 2 6M32 12c0 3 2 3 2 6" stroke="#8C8C87" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ItemAirPods() {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-[0_3px_0_rgba(20,20,20,0.18)]" fill="none">
      <rect x="14" y="16" width="36" height="32" rx="11" fill="#FFFFFF" stroke="#141414" strokeWidth="2.2" />
      <line x1="14" y1="28" x2="50" y2="28" stroke="#141414" strokeWidth="1.8" />
      <rect x="27" y="25.5" width="10" height="4" rx="2" fill="#D9DCE1" stroke="#141414" strokeWidth="1.2" />
      <circle cx="32" cy="36" r="2" fill="#27C93F" />
    </svg>
  );
}

export function ItemNotebook() {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-[0_3px_0_rgba(20,20,20,0.18)]" fill="none">
      <rect x="16" y="10" width="32" height="44" rx="4" fill="#EEF0FF" stroke="#141414" strokeWidth="2.2" />
      <line x1="23" y1="10" x2="23" y2="54" stroke="#1F3DFF" strokeWidth="2.2" />
      <line x1="28" y1="22" x2="42" y2="22" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
      <line x1="28" y1="30" x2="40" y2="30" stroke="#8C8C87" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ItemBadgePin() {
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14 drop-shadow-[0_3px_0_rgba(20,20,20,0.18)]" fill="none">
      <circle cx="32" cy="27" r="15" fill="#1F3DFF" stroke="#141414" strokeWidth="2.2" />
      <path d="M25 40l-4 14 11-5 11 5-4-14" fill="#FFD24C" stroke="#141414" strokeWidth="2" strokeLinejoin="round" />
      <path d="M32 19l2.4 5 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8L32 19Z" fill="#FFFFFF" />
    </svg>
  );
}

/* ==================== TACTILE BIO & PROCESS BADGE ICONS ==================== */

export function TactileEarIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M8 10a4.5 4.5 0 1 1 9 0c0 3-2.5 3.5-2.5 6a2.5 2.5 0 0 1-5 0"
        fill="#FFD2B3"
        stroke="#141414"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path d="M11 10a1.5 1.5 0 0 1 3 0c0 1.2-1 1.8-1 3" stroke="#141414" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function TactileBrainIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M9 5a3.5 3.5 0 0 0-3.5 3.5c0 .7.2 1.3.5 1.8A3 3 0 0 0 4.5 13c0 1.3.8 2.4 2 2.8A3 3 0 0 0 12 17V5.5A2.5 2.5 0 0 0 9 5Zm6 0a3.5 3.5 0 0 1 3.5 3.5c0 .7-.2 1.3-.5 1.8A3 3 0 0 1 19.5 13c0 1.3-.8 2.4-2 2.8A3 3 0 0 1 12 17V5.5A2.5 2.5 0 0 1 15 5Z"
        fill="#FFA8C5"
        stroke="#141414"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TactileBrushIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path d="M18.5 3.5 20.5 5.5 11 15l-2-2 9.5-9.5Z" fill="#60A5FA" stroke="#141414" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 13c-2.5.5-4 2.5-4 5 2.5 0 4.5-1.5 5-4l-1-1Z" fill="#FFD24C" stroke="#141414" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function TactileCheckIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <circle cx="12" cy="12" r="9" fill="#2FBF65" stroke="#141414" strokeWidth="1.8" />
      <path d="m8 12.2 2.7 2.8 5.3-5.6" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TactileChartIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <rect x="4" y="13" width="4" height="7" rx="1" fill="#60A5FA" stroke="#141414" strokeWidth="1.6" />
      <rect x="10" y="9" width="4" height="11" rx="1" fill="#FFD24C" stroke="#141414" strokeWidth="1.6" />
      <rect x="16" y="4" width="4" height="16" rx="1" fill="#2FBF65" stroke="#141414" strokeWidth="1.6" />
    </svg>
  );
}

export function TactileRocketIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path
        d="M12 3c4 2.5 6 7 6 11l-3 2-3-2-3 2-3-2c0-4 2-8.5 6-11Z"
        fill="#FFFFFF"
        stroke="#141414"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2" fill="#1F3DFF" />
      <path d="M9.5 17.5 12 21l2.5-3.5" fill="#FF7262" stroke="#141414" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
