import type { Tier } from "@/lib/game";
import type { ReactNode } from "react";

/** The rare tiers get their own shine (see .tier-* in globals.css). */
const FX: Record<string, string> = {
  "Crown Jewel": "tier-crown",
  Diamond: "tier-diamond",
  "Gold Bar": "tier-gold",
};

interface TierPillProps {
  tier: Tier;
  /** Turn the shine off, e.g. in long lists where 50 shimmering badges would be noise. */
  animated?: boolean;
  compact?: boolean;
  children?: ReactNode;
}

export default function TierPill({ tier, animated = true, compact = false, children }: TierPillProps) {
  const size = compact ? "rounded px-1.5 text-[10px]" : "rounded-md px-2 py-0.5 text-xs";
  const fx = animated ? (FX[tier.name] ?? "") : "";
  return (
    <span className={`tier-pill font-bold whitespace-nowrap ring-1 ${size} ${tier.className} ${fx}`}>
      {children ?? tier.name}
    </span>
  );
}
