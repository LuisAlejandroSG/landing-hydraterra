import {
  Atom,
  Droplet,
  Droplets,
  Factory,
  FlaskConical,
  Hand,
  Leaf,
  Mountain,
  Recycle,
  ShieldCheck,
  Sparkles,
  Sprout,
  Timer,
  Waves,
} from "lucide-react";

// Medallones de Marca con íconos vectoriales de lucide-react en paleta oficial Verde + Azul
const BRAND_COLORS = {
  green: "#58A646",
  greenFill: "rgba(88, 166, 70, 0.16)",
  forest: "#154726",
  forestFill: "rgba(21, 71, 38, 0.14)",
  blue: "#47A7D3",
  blueFill: "rgba(71, 167, 211, 0.18)",
  blueDeep: "#0B4F8A",
  blueDeepFill: "rgba(11, 79, 138, 0.15)",
  gold: "#DDA83F",
  goldFill: "rgba(221, 168, 63, 0.18)",
};

const MEDALLION_CONFIG = {
  biodegradable: {
    Icon: Recycle,
    iconColor: BRAND_COLORS.green,
    iconFill: "none",
    Badge: Droplet,
    badgeColor: BRAND_COLORS.blue,
    badgeFill: BRAND_COLORS.blueFill,
  },
  riego: {
    Icon: Timer,
    iconColor: BRAND_COLORS.blueDeep,
    iconFill: BRAND_COLORS.blueFill,
    Badge: Droplets,
    badgeColor: BRAND_COLORS.green,
    badgeFill: BRAND_COLORS.greenFill,
  },
  gotasBrote: {
    Icon: Sprout,
    iconColor: BRAND_COLORS.green,
    iconFill: BRAND_COLORS.greenFill,
    Badge: Droplets,
    badgeColor: BRAND_COLORS.blue,
    badgeFill: BRAND_COLORS.blueFill,
  },
  dosificar: {
    Icon: Hand,
    iconColor: BRAND_COLORS.blueDeep,
    iconFill: BRAND_COLORS.blueFill,
    Badge: Sparkles,
    badgeColor: BRAND_COLORS.green,
    badgeFill: BRAND_COLORS.greenFill,
  },
  perlas300x: {
    Icon: Droplets,
    iconColor: BRAND_COLORS.blue,
    iconFill: BRAND_COLORS.blueFill,
    Badge: Sparkles,
    badgeColor: BRAND_COLORS.green,
    badgeFill: BRAND_COLORS.greenFill,
  },
  raizViva: {
    Icon: Leaf,
    iconColor: BRAND_COLORS.forest,
    iconFill: BRAND_COLORS.greenFill,
    Badge: Droplet,
    badgeColor: BRAND_COLORS.blue,
    badgeFill: BRAND_COLORS.blueFill,
  },
  bioshield: {
    Icon: ShieldCheck,
    iconColor: BRAND_COLORS.green,
    iconFill: BRAND_COLORS.greenFill,
    Badge: Droplet,
    badgeColor: BRAND_COLORS.blue,
    badgeFill: BRAND_COLORS.blueFill,
  },
  cienciaPct: {
    Icon: FlaskConical,
    iconColor: BRAND_COLORS.blueDeep,
    iconFill: BRAND_COLORS.blueFill,
    Badge: Leaf,
    badgeColor: BRAND_COLORS.green,
    badgeFill: BRAND_COLORS.greenFill,
  },
  biopolimero: {
    Icon: Atom,
    iconColor: BRAND_COLORS.blueDeep,
    iconFill: "none",
    Badge: Leaf,
    badgeColor: BRAND_COLORS.green,
    badgeFill: BRAND_COLORS.greenFill,
  },
  mineria: {
    Icon: Mountain,
    iconColor: BRAND_COLORS.blueDeep,
    iconFill: BRAND_COLORS.goldFill,
    Badge: Droplet,
    badgeColor: BRAND_COLORS.blue,
    badgeFill: BRAND_COLORS.blueFill,
  },
  acuicultura: {
    Icon: Waves,
    iconColor: BRAND_COLORS.blue,
    iconFill: "none",
    Badge: Leaf,
    badgeColor: BRAND_COLORS.green,
    badgeFill: BRAND_COLORS.greenFill,
  },
  industria: {
    Icon: Factory,
    iconColor: BRAND_COLORS.forest,
    iconFill: BRAND_COLORS.blueFill,
    Badge: Recycle,
    badgeColor: BRAND_COLORS.green,
    badgeFill: "none",
  },
};

const SIZE_STYLES = {
  sm: {
    shell: "w-12 h-12",
    main: "w-6 h-6",
    badgeWrap: "w-5 h-5 -bottom-0.5 -right-0.5",
    badgeIcon: "w-3 h-3",
  },
  md: {
    shell: "w-16 h-16",
    main: "w-8 h-8",
    badgeWrap: "w-6 h-6 -bottom-0.5 -right-0.5",
    badgeIcon: "w-3.5 h-3.5",
  },
  lg: {
    shell: "w-20 h-20",
    main: "w-10 h-10",
    badgeWrap: "w-7 h-7 -bottom-0.5 -right-0.5",
    badgeIcon: "w-4 h-4",
  },
};

const RING_STYLES = {
  white:
    "bg-gradient-to-br from-[#E8F3F8] via-white to-[#EEF9EA] shadow-[0_10px_26px_rgba(21,71,38,0.16)] border-2 border-white",
  green:
    "bg-gradient-to-br from-[#E8F3F8] via-white to-[#EEF9EA] shadow-[0_10px_26px_rgba(21,71,38,0.14)] border-3 border-[#58A646]",
  mist:
    "bg-gradient-to-br from-[#DCF0FA] via-[#E8F3F8] to-[#E6F7E2] shadow-[0_8px_22px_rgba(21,71,38,0.12)] border-2 border-white",
};

function MedallionShell({ children, size = "md", ring = "white", className = "" }) {
  const s = SIZE_STYLES[size] || SIZE_STYLES.md;
  const r = RING_STYLES[ring] || RING_STYLES.white;
  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 ${s.shell} ${r} ${className}`}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

export function HydraEmoji({ name, size = "md", ring = "white", className = "" }) {
  const cfg = MEDALLION_CONFIG[name] || MEDALLION_CONFIG.biodegradable;
  const s = SIZE_STYLES[size] || SIZE_STYLES.md;
  const { Icon, Badge } = cfg;

  return (
    <MedallionShell size={size} ring={ring} className={className}>
      <Icon
        className={s.main}
        color={cfg.iconColor}
        fill={cfg.iconFill}
        strokeWidth={2.1}
        aria-hidden="true"
      />
      <span
        className={`absolute inline-flex items-center justify-center rounded-full bg-white shadow-sm border border-[#DCEEF6] ${s.badgeWrap}`}
        aria-hidden="true"
      >
        <Badge
          className={s.badgeIcon}
          color={cfg.badgeColor}
          fill={cfg.badgeFill}
          strokeWidth={2.2}
          aria-hidden="true"
        />
      </span>
    </MedallionShell>
  );
}
