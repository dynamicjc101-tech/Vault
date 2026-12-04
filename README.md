# THE VAULT

A daily **rarest-answer heist** trivia game. Every day a new vault with three locks. Each lock is a prompt ("Name a dog breed"). Give an answer that's on the board — the rarer it is, the more **gold** you steal. But every answer you bank **burns its first letter** for the rest of the vault, and the **risk dial** can multiply your gold or trip the alarm.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4 and lucide-react. Game state lives in `localStorage` and sound effects are synthesized with Web Audio. Optional Supabase backend for real rarity (see below); without it the game runs on the built-in estimates.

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
| **3 locks** | One vault per day: three random prompts from the pool. Open all three to crack the vault; otherwise you're busted. |
| **Rarity** | Every answer has a rarity %: the share of players who give it. Gold = `25 × log₂(100 ÷ rarity)` (50% → 25, 1% → 166, 0.01% → 332). Starts from estimates, then follows what real players answer (see *Real rarity*). |
| **Fool's Gold** | Answers that sound rare but lots of people say (Pluto, Durian, Curling…). They pay what they're really worth. |
| **Risk dial** | Set before you answer. **Safe ×1**: any answer on the board. **Bold ×2**: must be 15% or rarer. **All-in ×3**: must be 5% or rarer. Miss the target and the alarm trips: the lock pays 0 gold. |
| **Burned letters** | Banking an answer burns its first letter for the rest of the vault. Trying a burned letter is refused and costs nothing. |
| **3 picks per lock** | Answers that aren't on the board cost a pick. Lose all three and the lock jams (0 gold). |
| **Forgiving input** | Case, accents, punctuation, spaces, "the/a/an" and plurals are ignored. Aliases count, and so do other forms of the same word ("swim" or "swimmer" for Swimming). Shorthand and common misspellings are aliases (GSD, doxie, chiwawa). Extra words and word order are ignored ("German shepherd dog", "Shepherd German"). One typo is forgiven on words of 4+ letters. Near misses, sound-alikes and partial names ("Retriever") get a free "Did you mean…?" — press Enter again to take the top one. Misses can be flagged *Should count?* for review. |
| **Rarity tiers** | Crown Jewel ≤0.1% · Diamond ≤1% · Gold Bar ≤3% · Silver ≤8% · Cash ≤15% · Pocket Change, plus Fool's Gold. |
| **Ranking** | Your gold total is ranked against a simulated field of 2,000 crews for that day (deterministic per day), shown as a percentile and histogram. |

## Project layout

```
src/
  app/                 layout, page, global styles + animations
  data/prompts.ts      pool of 99 prompts; answer lines are "Name | rarity % | aliases | tags"
  lib/match.ts         normalization, aliases, word forms, word order, 1-typo tolerance, suggestions, burn-letter rule
  lib/rarity.ts        blends real answer counts into the estimates (guardrails, Fool's Gold)
  lib/remote.ts        Supabase REST calls: fetch counts, save answers, send reports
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

Open `src/data/prompts.ts`. Each prompt has an `id`, a `prompt`, a `hint`, an optional `startsWith` letter and an `answers` block with one answer per line:

```
Name | rarity % | aliases | tags
Labrador Retriever | 16 | labrador, lab | obvious
Durian | 1.5 | | fools-gold
```

- Lower rarity = rarer = more gold. Rarities per prompt should add up to about 100.
- Aliases are optional and comma-separated. Add shorthand and common misspellings here.
- Tags are optional: `obvious` (top answers; real data can never make them rarer) and `fools-gold` (sounds rare, isn't; give it a realistic estimate).
- Keep lists as complete as you can — a real answer that isn't listed costs the player a pick. Plurals are forgiven automatically.
- `startsWith: "S"` marks a letter prompt ("Name a country that starts with S"). Every answer must start with that letter. Letter prompts are always lock 1 and at most one a day, because banked answers burn their first letter.

The day number counts from `LAUNCH_DATE` in `src/lib/game.ts` (local midnight), Each day gets 3 random prompts from the whole pool, the same for everyone. The pool is shuffled once per cycle and dealt out three a day, so nothing repeats until all 99 prompts have been played (33 days); then it reshuffles. Adding or removing prompts also reshuffles the line-up, including today's, so add them in batches. Prompt ids key the real stats: never rename or reuse one. When two answers share an alias (like "roosevelt" or "los angeles"), typing it offers both instead of guessing. "+" and "#" are read as "plus" and "sharp", so C++ and C# match.

## Saved data

Past vaults live at `/archive` and `/vault/N`. Each keeps its own save (`the-vault:archive:N`), never sends answers to Supabase, and doesn't touch stats or streaks. `the-vault:history` records every finished vault for the archive list.

`localStorage` keys: `the-vault:game` (today's progress), `the-vault:stats` (played / cracked / streak / best), `the-vault:muted`, `the-vault:seen-help`. Clear them to replay a day.

`the-vault:player` is a random anonymous id, only used when the Supabase backend is on.

## Real rarity (Supabase)

The game's Supabase project URL and publishable key are built into `src/lib/remote.ts`, so it works with no setup. To point it at a different project, set these (in `.env.local`, or in Vercel → Settings → Environment Variables):

```
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Only the publishable key goes in the app. Never put a secret / service-role key here.

How it works:

- **`answer_events`**: every banked answer (one per anonymous player per lock per day). Insert-only for the public; nobody can read it through the API.
- **`answer_stats`**: answer counts per prompt (`prompt_id`), readable by everyone. Rebuilt every day at 08:00 UTC by the pg_cron job `vault-refresh-answer-stats`, which runs `public.refresh_answer_stats()` over all earlier days.
- At the start of a game the counts are fetched once and saved with the game, so scores never shift mid-day. Under 25 answers on a lock the estimates are used; from 25 to 200 they're blended; from 200 on, the real share is used. An answer can't get more than 10× rarer than its estimate, and `obvious` answers never get rarer.
- **`missing_reports`**: "Should count?" flags. Review them in the Supabase Table Editor; add good ones to `prompts.ts` and set `status` to `added` or `rejected`.
- **`missed_guesses`**: every guess that wasn't on the board (insert-only). The **`missed_guess_counts`** view lists the most common ones per prompt; real answers that keep showing up there belong in `prompts.ts`.
- **`heist_ratings`** and **`prompt_ideas`**: the 1–5 rating and the "Got an idea for a prompt?" box on the results screen (insert-only). The **`heist_rating_summary`** view averages ratings per day; set an idea's `status` to `used` or `rejected` once reviewed.

To recount right away, run `select public.refresh_answer_stats();` in the Supabase SQL editor.
