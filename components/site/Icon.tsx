// 1.75 pt line icons on a 24 pt grid, round caps (the app's icon rules).
const PATHS = {
  chev: "M9 6 l6 6 l-6 6",
  check: "M5 12.5 l4.5 4.5 L19 7",
  target: "M21 12 a9 9 0 1 1 -18 0 a9 9 0 0 1 18 0 Z M17 12 a5 5 0 1 1 -10 0 a5 5 0 0 1 10 0 Z M12.6 12 a.6 .6 0 1 1 -1.2 0 a.6 .6 0 0 1 1.2 0 Z",
  church: "M12 3 v4 M10 5 h4 M6 21 V12 l6 -4 l6 4 v9 Z M10 21 v-4 a2 2 0 0 1 4 0 v4",
  book: "M12 7 C10.2 5.6 7.2 5.1 4 5.8 V18.2 C7.2 17.5 10.2 18 12 19.4 C13.8 18 16.8 17.5 20 18.2 V5.8 C16.8 5.1 13.8 5.6 12 7 Z M12 7 V19.4",
  map: "M9 4.5 L3.5 6.5 v13 l5.5 -2 l6 2 l5.5 -2 v-13 l-5.5 2 Z M9 4.5 v13 M15 6.5 v13",
  link: "M10.5 13.5 a4 4 0 0 0 5.66 0 l2.5 -2.5 a4 4 0 0 0 -5.66 -5.66 l-1 1 M13.5 10.5 a4 4 0 0 0 -5.66 0 l-2.5 2.5 a4 4 0 0 0 5.66 5.66 l1 -1",
  word: "M6 19 L12 5 l6 14 M8.4 14 h7.2",
  time: "M3.5 12 h17 M8 8.5 v7 M16 8.5 v7",
  context: "M4 6.5 h16 M4 12 h10 M4 17.5 h13",
  lock: "M8 11 V8 a4 4 0 0 1 8 0 v3 M6.5 11 h11 a1 1 0 0 1 1 1 v7 a1 1 0 0 1 -1 1 h-11 a1 1 0 0 1 -1 -1 v-7 a1 1 0 0 1 1 -1 Z",
  pen: "M5 19 l1 -4 L16.5 4.5 l3 3 L9 18 Z M14.5 6.5 l3 3",
  columns: "M5 5 h5.5 v14 H5 Z M13.5 5 H19 v14 h-5.5 Z",
  say: "M5 6 h14 a1 1 0 0 1 1 1 v9 a1 1 0 0 1 -1 1 H10.5 L6.5 20.5 V17 H5 a1 1 0 0 1 -1 -1 V7 a1 1 0 0 1 1 -1 Z",
  cal: "M5 6.5 h14 a1 1 0 0 1 1 1 V19 a1 1 0 0 1 -1 1 H5 a1 1 0 0 1 -1 -1 V7.5 a1 1 0 0 1 1 -1 Z M4 10.5 h16 M8.5 4 v4 M15.5 4 v4",
  person: "M12 12 a4 4 0 1 0 0 -8 a4 4 0 0 0 0 8 Z M5 20 a7 7 0 0 1 14 0",
  split: "M12 4 v6 M12 10 l-6 5 v5 M12 10 l6 5 v5",
  file: "M7 4 h7 l4 4 v11 a1 1 0 0 1 -1 1 H7 a1 1 0 0 1 -1 -1 V5 a1 1 0 0 1 1 -1 Z M14 4 v4 h4 M9 13 h6 M9 16.5 h4",
  phone: "M8 3.5 h8 a1.5 1.5 0 0 1 1.5 1.5 v14 a1.5 1.5 0 0 1 -1.5 1.5 H8 a1.5 1.5 0 0 1 -1.5 -1.5 V5 A1.5 1.5 0 0 1 8 3.5 Z M10.5 17.5 h3",
  send: "M12 19 V5 M6 11 l6 -6 l6 6",
  mail: "M4 6.5 h16 a1 1 0 0 1 1 1 v9 a1 1 0 0 1 -1 1 H4 a1 1 0 0 1 -1 -1 v-9 a1 1 0 0 1 1 -1 Z M3.5 7.5 l8.5 6 l8.5 -6",
  clock: "M21 12 a9 9 0 1 1 -18 0 a9 9 0 0 1 18 0 Z M12 7.5 V12 l3 2",
  plus: "M12 5 v14 M5 12 h14",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 17, color = "currentColor", className = "" }: { name: IconName; size?: number; color?: string; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`} style={{ color }}>
      <path d={PATHS[name]} stroke="currentColor" strokeWidth="1.75" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
