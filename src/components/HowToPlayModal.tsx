"use client";

import Modal from "@/components/Modal";
import { DIALS, FOOLS_GOLD_TIER, JACKPOT_BASE, JACKPOT_TIER, MAX_PICKS, TIERS, formatRarity } from "@/lib/game";
import { Coins, Flame, KeyRound, LockKeyholeOpen, Siren, Trophy } from "lucide-react";

interface HowToPlayModalProps {
  open: boolean;
  onClose: () => void;
}

export default function HowToPlayModal({ open, onClose }: HowToPlayModalProps) {
  return (
    <Modal open={open} title="How to play" onClose={onClose}>
      <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
        <p>
          A new vault every day. Each vault has <b className="text-white">three locks</b>, and each lock is a prompt
          like <i>“Name a fruit.”</i> Give an answer that’s on the board — the <b className="text-gold">rarer</b> it is,
          the more gold you steal.
        </p>

        <Rule icon={<LockKeyholeOpen className="size-4 text-emerald-300" />} title="Rarity is everything">
          Every answer shows the share of players who gave it. Gold = 25 × log₂(100 ÷ rarity), so a 50% answer is
          worth 25 gold and a 1% answer is worth 166.
        </Rule>

        <Rule icon={<Coins className="size-4 text-gold" />} title="Jackpot and Fool’s Gold">
          <p>
            <b className="text-white">💰 Jackpot</b> — the rarest answer real players actually gave on a lock. It pays{" "}
            {JACKPOT_BASE} gold before the dial.
          </p>
          <p className="mt-1">
            <b className="text-white">🎭 Fool’s Gold</b> — sounds rare, but lots of people say it (think <i>Pluto</i>).
            It pays what it’s really worth.
          </p>
        </Rule>

        <Rule icon={<Siren className="size-4 text-alarm" />} title="Set the risk dial">
          <ul className="mt-1 space-y-0.5">
            {DIALS.map((d) => (
              <li key={d.id}>
                <b className="text-white">
                  {d.label} ×{d.multiplier}
                </b>{" "}
                — {d.blurb}
              </li>
            ))}
          </ul>
          <p className="mt-1">Trip the alarm and the lock pays nothing.</p>
        </Rule>

        <Rule icon={<Flame className="size-4 text-orange-400" />} title="Burned letters">
          Once you bank an answer, its first letter is burned for the rest of the vault. Bank <i>Mars</i> and{" "}
          <i>Mercury</i> is off-limits. Trying a burned letter doesn’t cost a pick.
        </Rule>

        <Rule icon={<KeyRound className="size-4 text-gold" />} title={`${MAX_PICKS} picks per lock`}>
          Answers that aren’t on the board cost a pick. Run out and the lock jams. Small typos, short names and extra words
          are forgiven. Close guesses get a free “Did you mean…?” — press Enter again to take the top one. If a
          guess you think should count misses, tap <i>Should count?</i> and it’s sent for review.
        </Rule>

        <Rule icon={<Trophy className="size-4 text-gold" />} title="Crack the vault">
          Open all three locks to crack it. Your gold is ranked against the day’s crew of players.
        </Rule>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {TIERS.map((t, i) => (
            <span key={t.name} className={`rounded-md px-2 py-0.5 text-xs font-bold ring-1 ${t.className}`}>
              {t.emoji} {t.name} {i === TIERS.length - 1 ? `>${formatRarity(TIERS[i - 1].max)}` : `≤${formatRarity(t.max).replace("<", "")}`}
            </span>
          ))}
          {[JACKPOT_TIER, FOOLS_GOLD_TIER].map((t) => (
            <span key={t.name} className={`rounded-md px-2 py-0.5 text-xs font-bold ring-1 ${t.className}`}>
              {t.emoji} {t.name}
            </span>
          ))}
        </div>
      </div>
    </Modal>
  );
}

function Rule({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-black/25 p-3 ring-1 ring-white/5">
      <p className="mb-1 flex items-center gap-2 font-semibold text-white">
        {icon} {title}
      </p>
      <div>{children}</div>
    </div>
  );
}
