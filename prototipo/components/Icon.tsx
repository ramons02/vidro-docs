const paths = {
  home: "M3 11l9-8 9 8M5 10v10h14V10",
  doc: "M7 3h8l4 4v14H7zM14 3v5h5M10 13h6M10 17h6",
  users: "M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M16 4.5a3.5 3.5 0 010 7M18 14c2 .6 3.3 2.5 3.5 6",
  box: "M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10",
  coin: "M14.5 9a2.5 2 0 00-2.5-1.5c-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2A2.7 2 0 019.5 15M12 6v1.5M12 16.5V18",
  calc: "M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01",
  cal: "M4 10h16M9 3v4M15 3v4",
  plus: "M12 5v14M5 12h14",
  wa: "M4 20l1.3-4.2A8 8 0 1112 20a8 8 0 01-3.8-1z",
  list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
  mega: "M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM15 9a4 4 0 010 6",
  pen: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
} as const;

export type IconName = keyof typeof paths;

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg className="ic" viewBox="0 0 24 24" aria-hidden>
      {name === "users" && <circle cx="9" cy="8" r="3.5" />}
      {name === "coin" && <circle cx="12" cy="12" r="9" />}
      {name === "calc" && <rect x="5" y="3" width="14" height="18" rx="2" />}
      {name === "cal" && <rect x="4" y="5" width="16" height="15" rx="2" />}
      <path d={paths[name]} />
    </svg>
  );
}
