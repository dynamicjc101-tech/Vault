# THE VAULT

A daily **rarest-answer heist** trivia game. Every day a new vault with three locks. Each lock is a prompt ("Name a dog breed"). Give an answer that's on the board — the rarer it is, the more **gold** you steal. But every answer you bank **burns its first letter** for the rest of the vault, and the **risk dial** can multiply your gold or trip the alarm.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4 and lucide-react. No backend: state lives in `localStorage`, and sound effects are synthesized with Web Audio.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

Requires Node 18.18+ (tested on Node 26).

## How to play

| Rule | Details |
| --- | --- |
| **3 locks** | One vault per day, three prompts. Open all three to crack the vault; otherwise you're busted. |
| **Rarity** | Every answer has a rarity %: the share of players who give it. Gold = `25 × log₂(100 ÷ rarity)` (50% → 25, 1% → 166, 0.01% → 332). |
| **Risk dial** | Set before you answer. **Safe ×1**: any answer on the board. **Bold ×2**: must be 15% or rarer. **All-in ×3**: must be 5% or rarer. Miss the target and the alarm trips: the lock pays 0 gold. |
| **Burned letters** | Banking an answer burns its first letter for the rest of the vault. Trying a burned letter is refused and costs nothing. |
| **3 picks per lock** | Answers that aren't on the board cost a pick. Lose all three and the lock jams (0 gold). |
| **Forgiving input** | Case, accents, punctuation, spaces, "the/a/an" and plurals are ignored. Aliases count, and so do other forms of the same word ("swim" or "swimmer" for Swimming). One typo is forgiven on words of 4+ letters. Near misses get a free "Did you mean…?". |
| **Rarity tiers** | Mythic ≤0.1% · Legendary ≤1% · Epic ≤3% · Rare ≤8% · Uncommon ≤15% · Common. |
| **Ranking** | Your gold total is ranked against a simulated field of 2,000 crews for that day (deterministic per day), shown as a percentile and histogram. |

## Project layout

```
src/
  app/                 layout, page, global styles + animations
  data/dailyVaults.ts  3 vaults × 3 prompts; answer lines are "Name | rarity % | aliases"
  lib/match.ts         normalization, aliases, 1-typo tolerance, suggestions, burn-letter rule
  lib/game.ts          stages, rarity tiers, dials, scoring, daily seed (LAUNCH_DATE), simulated field + percentile, stats, share text
  lib/audio.ts         Web Audio sound effects
  components/
    Game.tsx           main controller (state, persistence, flow)
    StageView.tsx      prompt, dial, answer input, feedback, per-lock reveal
    VaultDial.tsx      the risk dial
    AlphabetTracker.tsx burned letters A–Z
    SummaryModal.tsx   end-of-day results, rank histogram, stats, share
    HowToPlayModal.tsx rules
    Celebration.tsx    win (vault door swings open) / lose (alarm + bars) animations
    Modal.tsx          shared modal shell
```

## Editing the puzzles

Open `src/data/dailyVaults.ts`. Each prompt has an `answers` block with one answer per line:

```
Name | rarity % | aliases
Labrador Retriever | 16 | labrador, lab
```

- Lower rarity = rarer = more gold. Rarities per prompt should add up to about 100.
- Aliases are optional and comma-separated.
- Keep lists complete for closed categories — a real answer that isn't listed costs the player a pick.

The day number counts from `LAUNCH_DATE` in `src/lib/game.ts` (local midnight), and the game rotates through the vaults in order. Add more vaults to the array to lengthen the rotation.

## Saved data

`localStorage` keys: `the-vault:game` (today's progress), `the-vault:stats` (played / cracked / streak / best), `the-vault:muted`, `the-vault:seen-help`. Clear them to replay a day.
