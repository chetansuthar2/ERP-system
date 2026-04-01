import { type IconName } from "@/components/transport-erp-data";

export function Icon({ icon }: { icon: IconName }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (icon === "dashboard") {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    );
  }
  if (icon === "people") {
    return (
      <svg {...common}>
        <path d="M7 20a5 5 0 0 1 10 0" />
        <circle cx="12" cy="8" r="4" />
      </svg>
    );
  }
  if (icon === "booking") {
    return (
      <svg {...common}>
        <path d="M3 8h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
        <path d="M7 8V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" />
        <path d="M3 12h18" />
      </svg>
    );
  }
  if (icon === "calendar") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </svg>
    );
  }
  if (icon === "invoice" || icon === "document") {
    return (
      <svg {...common}>
        <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </svg>
    );
  }
  if (icon === "payment" || icon === "bank") {
    return (
      <svg {...common}>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18M8 14h.01M12 14h4" />
      </svg>
    );
  }
  if (icon === "vehicle") {
    return (
      <svg {...common}>
        <path d="M5 16l1.5-5a2 2 0 0 1 1.9-1.4h7.2A2 2 0 0 1 17.5 11L19 16" />
        <path d="M3 16h18v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-1H8v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
      </svg>
    );
  }
  if (icon === "report") {
    return (
      <svg {...common}>
        <path d="M4 19h16" />
        <path d="M7 15V9M12 15V5M17 15v-3" />
      </svg>
    );
  }
  if (icon === "settings") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82 2 2 0 1 1-2.83 2.83A1.65 1.65 0 0 0 15 19.4a1.65 1.65 0 0 0-1 .6 2 2 0 1 1-4 0 1.65 1.65 0 0 0-1-.6 1.65 1.65 0 0 0-1.82.33 2 2 0 1 1-2.83-2.83A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-.6-1 2 2 0 1 1 0-4 1.65 1.65 0 0 0 .6-1 1.65 1.65 0 0 0-.33-1.82 2 2 0 1 1 2.83-2.83A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-.6 2 2 0 1 1 4 0 1.65 1.65 0 0 0 1 .6 1.65 1.65 0 0 0 1.82-.33 2 2 0 1 1 2.83 2.83A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 .6 1 2 2 0 1 1 0 4 1.65 1.65 0 0 0-.6 1Z" />
      </svg>
    );
  }
  if (icon === "key") {
    return (
      <svg {...common}>
        <circle cx="8" cy="12" r="3.2" />
        <path d="M11.2 12H21" />
        <path d="M17 12v2" />
        <path d="M19 12v2" />
      </svg>
    );
  }
  if (icon === "edit") {
    return (
      <svg {...common}>
        <path d="M3 21h6" />
        <path d="M14.8 4.2a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L9 20l-4 1 1-4Z" />
      </svg>
    );
  }
  if (icon === "trash") {
    return (
      <svg {...common}>
        <path d="M4 7h16" />
        <path d="M10 11v6M14 11v6" />
        <path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" />
        <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}
