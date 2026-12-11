// One simple line drawing per career, used by the showroom frames and gallery cards.
// To use a real picture instead, set the career's `image` in data/careers.ts and swap it in here.
export const ART: Record<string, string> = {
  coins: "M3 7c0-1.7 2.7-3 6-3s6 1.3 6 3-2.700 3-6 3-6-1.3-6-3zM3 7v5c0 1.700 2.700 3 6 3M9 14c0-1.700 2.700-3 6-3s6 1.3 6 3-2.700 3-6 3-6-1.300-6-3zM9 14v3c0 1.700 2.700 3 6 3s6-1.300 6-3v-3",
  megaphone: "M3 10v4h4l9 5V5l-9 5H3zM7 14l1.500 6h3L10 15.500M19 9c1.300 1.700 1.300 4.300 0 6",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  "file-check": "M6 3h8l5 5v13H6zM14 3v5h5M9 14l2.500 2.500L16 12",
  settings: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z",
  users: "M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 21c0-4 3-6 7-6s7 2 7 6M16 4.500a4 4 0 0 1 0 7M18 15.500c2.500.700 4 2.500 4 5.500",
  "bar-chart-3": "M3 3v18h18M8 17v-5M13 17V7M18 17v-8",
  palette: "M12 3a9 9 0 1 0 0 18c1.500 0 2-1 2-2 0-1.500-1-2 .500-3s6.500 1 6.500-4c0-5-4-9-9-9zM7.500 11h.01M10 7h.01M15 7h.01",
  headphones: "M4 16v-4a8 8 0 0 1 16 0v4M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z",
};

export function CareerArt({ icon, size = 48 }: { icon: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ART[icon] ?? ART.code} />
    </svg>
  );
}
