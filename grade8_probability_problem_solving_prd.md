# Product Requirements Document (PRD)
## Probability Problem Solving — Chance, Sample Spaces & Compound Events | Grade 8 Math
### Intellia SG | Global Grade 8 Mathematics Curriculum

---

## 1. Executive Summary

This document defines the product requirements for **"ChanceQuest — The Golden Spinner Mystery"**, an interactive, gamified, simulation-based lesson module for **Grade 8 students (age 13–14)**, teaching **Probability Problem Solving**: sample spaces, theoretical and experimental probability, complementary events, mutually exclusive and non-mutually-exclusive events, independent compound events, tree diagrams, two-way tables, Venn diagrams, expected frequency, and dependent events (without replacement).

The module is built as a standalone **React 18 (Vite + JSX + Tailwind)** web application and is designed to **strictly mirror the visual language, UX structure, component architecture and interaction patterns** of the reference product:

- Reference site: **https://grade5-time-intervals.vercel.app/**
- Reference repository: **https://github.com/p1pachare-cloud/Grade5-Time-Intervals** (now served from `github.com/Intellia-SG/Grade5-Time-Intervals`)

> **Note on the reference:** the reference repo's own PRD describes equal-tau colours, but the **live build** uses a dark "midnight-indigo" theme (`#0c0e28` background, `#191c4d` cards, `#2e337d` borders, amber/gold accents, Fredoka + Nunito). This module follows the **live build** — what students actually see — not the older PRD text. See Section 10.

The module will be uploaded to the Intellia course catalogue at the page provided:

```
Parent course page: https://intelliasg.com/courses/grade-3-math
Proposed lesson path: https://intelliasg.com/courses/grade-3-math/lessons/probability-problem-solving/
```

(The base path is configurable at build time — see TRD §3.2 — so the module can be moved to a `grade-8-math` course later without code changes.)

Audio narration follows the **ElevenLabs pipeline** documented in `audio_generation_pipeline.md` (Voice: **Alice**, Voice ID: `Xb7hH8MSUJpSbSDYk0k2`, Model: `eleven_multilingual_v2`), using the same hybrid **pre-generation + dynamic fallback** architecture, the same per-style voice settings table, the same `say() / ask() / cheer() / emphasize() / think() / celebrate() / instruct()` segment helpers, and the same strict rule that **only paragraph text and questions are narrated — never titles, headings or labels**.

The lesson follows a global, multicultural narrative: the **Global Chance Detectives** — John, Mike, Sarah, Emma, Liam, Sofia, Noah, Aisha, Carlos, Yuki, Priya and Ravi — meet at the **World Youth Games Festival**, where a mysterious "Golden Spinner" prize stall claims *"Win 1 in every 2 spins!"* The detectives use probability to test the claim, map every possible outcome, and solve ten festival mysteries across ten world landmarks.

The module follows Intellia's **6-phase learner journey** and is strictly **learn-first, then practise**:

```
INTRO → WONDER → STORY → SIMULATE (learn by doing) → PRACTICE (100 random questions) → REFLECT
```

**Randomization is a core requirement:** every practice question is **procedurally generated** at runtime (fresh numbers, names, contexts, option order and distractors) from a per-session seed. No two sessions see the same question set, and retrying a world generates brand-new questions.

---

## 2. Product Vision & Goals

**Vision**
To turn probability from a formula-memorising chapter into detective work — learners *predict*, *simulate*, *map outcomes*, and *reason* their way to answers, discovering for themselves why theory and experiment converge, why you multiply along branches, and why you subtract the overlap.

**Goals**

| Goal | Metric |
|---|---|
| Learning Completion | ≥85% of students complete all 6 phases |
| Learn-First Integrity | 100% of students complete Simulate before Practice unlocks |
| Practice Engagement | ≥90% attempt at least 10 practice questions |
| Score Achievement | Average practice score ≥70% on first attempt |
| Session Duration | Average engagement ≥22 minutes per session |
| Curriculum Alignment | 100% aligned to global Grade 8 probability standards (Section 4) |
| Simulation Interaction Rate | ≥95% attempt all 3 simulation stations |
| Large-Trial Discovery | ≥70% run a 1,000-trial simulation in Station A |
| Randomization Integrity | 0 identical question sets across 10,000 generated sessions |
| Misconception Recovery | ≥60% correct on 2nd attempt after a misconception-targeted hint |

---

## 3. Target Users

**Primary: Grade 8 Students (Age 13–14)**
- Fluent with fractions, decimals, percentages and ratio; ready for formal notation such as `P(A)`, `P(A′)`, `P(A and B)`
- Respond well to investigation, challenge and "prove it" framing — less to childish visuals
- Motivated by streaks, badges, leaderboards-of-self (stars), and a mystery story arc
- International classroom context: games, sports, festivals, travel, surveys, weather forecasts

**Secondary: Teachers & Parents**
- Assign as classwork, homework, revision or enrichment
- Expect alignment to recognised global standards
- Monitor progress via in-lesson phase indicators and the Reflect summary

**Tone note:** Grade 8 learners are teenagers. Visuals stay playful (matching the reference) but copy, mascot lines and story are written to be **witty, not babyish** — "Detective", "Investigate", "Evidence", not "Yay, little friend!"

---

## 4. Curriculum Alignment — Global Grade 8 Mathematics

**Topic:** Probability Problem Solving
**Programme:** Intellia Grade 8 Math — Statistics & Probability
**Lesson URL:** `https://intelliasg.com/courses/grade-3-math/lessons/probability-problem-solving/`

**Source references (cross-referenced against major global frameworks):**

| Framework | Coverage relevant to this module |
|---|---|
| U.S. Common Core — 7.SP.C.5–8 (taught/revised in Grade 8) | Probability as 0–1 likelihood; experimental vs theoretical; probability models; compound events via lists, tables, tree diagrams and simulation |
| U.S. Common Core HS — S-CP (extension) | Independence; "and"/"or" rules (Hard tier only) |
| Singapore MOE — Secondary 1/2 Mathematics | Sample space; P(E) = n(E)/n(S); experimental probability; complement; simple combined events |
| UK National Curriculum — Key Stage 3 (Years 7–9) | Probability scale 0–1; outcomes summing to 1; sample spaces; tables, grids and Venn diagrams; experimental vs theoretical |
| Cambridge Lower Secondary — Stage 8 | Combined events via sample space diagrams; relative frequency vs theoretical probability |
| Australian Curriculum v9 — Year 8 Probability | Complementary events sum to 1; two-way tables, tree diagrams and Venn diagrams for 2 events; repeated experiments and simulation |
| CBSE/NCERT Class 8 — Data Handling (Chance & Probability) | Outcomes, equally likely outcomes, events and their probability |
| ICSE Class 8 — Probability | Sample space, events, probability of an event, complementary events |
| IB MYP Year 3 | Theoretical/experimental probability, sample space representations |

> Exact standard codes must be re-verified against the latest published syllabus documents before release, since several boards (CBSE, Australian Curriculum) revised their documents recently.

**Learning Objectives Covered:**

| LO | Description |
|---|---|
| LO1 | List the sample space of an experiment systematically (lists, grids, trees) |
| LO2 | Calculate theoretical probability `P(E) = favourable outcomes ÷ total equally likely outcomes`, in simplest form, as a decimal and as a percentage |
| LO3 | Use the complement rule: `P(not A) = 1 − P(A)` |
| LO4 | Calculate experimental probability (relative frequency) and explain why it approaches theoretical probability as trials increase |
| LO5 | Use the addition rule for mutually exclusive events: `P(A or B) = P(A) + P(B)` |
| LO6 | Use the general addition rule with overlap (via Venn diagrams): `P(A or B) = P(A) + P(B) − P(A and B)` |
| LO7 | Use tree diagrams and the multiplication rule for independent events: `P(A and B) = P(A) × P(B)` |
| LO8 | Read and calculate probabilities from two-way tables and Venn diagrams |
| LO9 | Calculate expected frequency `= number of trials × P(E)` and judge whether a game is fair |
| LO10 | Solve multi-step problems involving dependent events (selection without replacement) |

**Concrete → Pictorial → Abstract (CPA) Progression:**
- **Concrete:** Virtual coins, dice, spinners and marble bags that students *run* (1, 10, 100 or 1,000 trials) and watch results build live
- **Pictorial:** Tree diagrams, 6×6 two-dice grids, two-way tables and Venn diagrams that students *build and tap*
- **Abstract:** Probability rules and equations — `P(A′) = 1 − P(A)`, `P(A and B) = P(A) × P(B)`, `P(A or B) = P(A) + P(B) − P(A and B)`

**Number Ranges by Difficulty:**
- **Easy:** Single events; sample space ≤ 12; denominators ≤ 12; one-step
- **Medium:** Two-stage events; sample space ≤ 36; tables/Venn with totals ≤ 60; simplification required
- **Hard:** Three-stage trees, without-replacement, overlap reasoning, expected-frequency judgements, mixed representations; totals ≤ 200

**Vocabulary Focus:**
"outcome", "event", "sample space", "equally likely", "theoretical probability", "experimental probability", "relative frequency", "trial", "complement", "mutually exclusive", "independent", "dependent", "with / without replacement", "tree diagram", "two-way table", "Venn diagram", "intersection (and)", "union (or)", "expected frequency", "fair", "biased"

---

## 5. The 6-Phase Learner Journey (Intellia Model)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ INTRO SCREEN → Progress Map (6-step tracker, sticky top bar)               │
│ Category pill: "Grade 8 Math"   Title: "ChanceQuest"                       │
│ Subtitle: "Probability Problem Solving — Predict, Simulate, Prove!"        │
│ Mascot banner: Dicey says "Every game has a secret. Let's find it! 🎲"     │
│ 5 phase cards: Wonder · Story · Simulate · Practice · Reflect              │
│ Big gold CTA: "🚀 Begin Your Investigation!"                               │
│ Feature pills: "100 Random Questions" · "Live Simulations" · "8 Badges"    │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
                                     ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 1 — WONDER (≈2 min)                                                  │
│                                                                             │
│ Hook: "At the World Youth Games Festival, a stall sign says: 'Spin the     │
│ Golden Spinner — win 1 in every 2 spins!' The spinner has 8 equal          │
│ sections. Only 3 of them are gold. Is the sign telling the truth?"         │
│                                                                             │
│ Visual: Animated 8-sector spinner (3 gold, 5 indigo) spinning on a stall   │
│ with festival lights; flashing sign "WIN 1 IN 2!"                          │
│ Interaction: Student votes BEFORE learning — "True" / "False" / "Not sure" │
│ (vote stored; revisited at the end of the Story phase)                    │
│ Narration (ElevenLabs, thinking style) reads the hook                      │
│ → Mascot "Dicey" appears, suspicious: "Hmm… sounds too good. Let's        │
│   investigate with PROBABILITY!"                                           │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
                                     ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 2 — STORY (≈3–4 min) — "The Global Chance Detectives"               │
│ 6 illustrated panels, each with a key idea card (learn-first content)      │
│                                                                             │
│ Panel 1: The team forms — the "Global Chance Detectives"                  │
│ Panel 2: Sarah finds theoretical probability: P(gold) = 3/8               │
│ Panel 3: Mike spins 20 times → 11 golds. Yuki: "Run more trials!"         │
│          400 spins → 148 golds ≈ 0.37. Law of large numbers.               │
│ Panel 4: Aisha & Carlos build a tree diagram: coin + dice = 12 outcomes   │
│ Panel 5: Priya & Ravi read a two-way table and a Venn diagram             │
│ Panel 6: Liam's mystery bag — without replacement. Case closed!           │
│                                                                             │
│ → Animated slide-in panels, ElevenLabs narration per panel                 │
│ → Key vocabulary highlighted in amber                                      │
│ → Wonder vote revisited: "You voted ___. The answer: FALSE — 3/8 < 1/2."  │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
                                     ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 3 — SIMULATE (≈7–9 min) — "The Detective Lab"                        │
│ 3 stations; each opens with a CONCEPT CARD (learn) → TRY IT (simulate)     │
│ → CHECKPOINT (1 random question). All 3 required to unlock Practice.       │
│                                                                             │
│ Station A — "Chance Machine" (Concrete)                                    │
│ Predict → run 1/10/100/1,000 trials of a coin, die, spinner or bag →       │
│ watch the relative-frequency line converge on the theoretical line.        │
│                                                                             │
│ Station B — "Outcome Mapper" (Pictorial)                                   │
│ Build tree diagrams, tap cells on a two-dice grid, sort festival visitors  │
│ into a Venn diagram / two-way table, then count favourable ÷ total.        │
│                                                                             │
│ Station C — "Rule Forge" (Abstract)                                        │
│ Choose the right rule (complement / add / add-minus-overlap / multiply /   │
│ without replacement), then fill the equation with the Fraction Pad.        │
│                                                                             │
│ → Dicey reacts to each completed station                                   │
│ → ElevenLabs narrates concept cards, instructions and feedback            │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
                                     ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 4 — PRACTICE (≈10–12 min)                                            │
│                                                                             │
│ IntelliPlay™: 100 procedurally generated questions across 10 worlds       │
│ (each world = a global landmark at the festival's world tour)              │
│ 10 questions per world; next world unlocks at ≥6/10                        │
│ Stars (1–3), XP, badges, streak fire counter active                        │
│ Retry a world → brand-new random questions                                 │
│ → Encouragement-first feedback, 2 hints, then a worked solution            │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
                                     ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 5 — REFLECT (≈2 min)                                                 │
│                                                                             │
│ 3-question random Exit Ticket (one each: complement, tree, Venn/table)     │
│ Journal prompt: "Design your own fair festival game. What is the chance    │
│ of winning, and how do you know it's fair? Tell Dicey!"                    │
│ Summary card: XP, stars, badges, strongest & weakest skill                 │
│ Lesson complete badge unlocks. "Share with your teacher!" (export image)   │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Phase 2 — Story Script (Full)

**Story world:** The World Youth Games Festival — a travelling festival whose game stalls are themed after ten world cities. Twelve students from different countries form the **Global Chance Detectives** after spotting the suspicious Golden Spinner sign.

| Panel | Characters | On-screen paragraph (narrated verbatim) | Key idea card (title not narrated) |
|---|---|---|---|
| 1 | Whole team | "Twelve students from around the world met at the World Youth Games Festival. When they saw the Golden Spinner sign, John said, 'Win one in every two spins? Let's check that.' The Global Chance Detectives were born." | **Probability** measures how likely an event is, from 0 (impossible) to 1 (certain). |
| 2 | Sarah, Emma | "Sarah counted the sections. 'There are 8 equal sections and 3 are gold. So the theoretical probability of gold is 3 out of 8.' Emma wrote it down: P(gold) = 3/8, which is 0.375, or 37.5%." | **Theoretical probability** = favourable outcomes ÷ total equally likely outcomes. |
| 3 | Mike, Yuki | "Mike spun 20 times and got gold 11 times. 'That's 11/20 — more than half! The sign is right!' Yuki shook her head. 'Twenty spins is not enough evidence.' After 400 spins they had 148 golds — about 0.37, very close to 3/8." | **Experimental probability** (relative frequency) = times event happened ÷ number of trials. More trials → closer to theory. |
| 4 | Aisha, Carlos | "At the Paris stall, Aisha tossed a coin and Carlos rolled a dice. They drew a tree diagram and found 12 equally likely outcomes. Only one of them was heads and a six, so the probability is 1/12." | **Tree diagrams** show every outcome. For independent events, multiply along the branches: 1/2 × 1/6 = 1/12. |
| 5 | Priya, Ravi, Noah | "Priya surveyed 40 visitors. 22 played Robot Soccer, 15 played Puzzle Dome, and 7 played both. Ravi drew a Venn diagram. 'If we just add 22 and 15, we count those 7 people twice!' So 30 out of 40 visitors played at least one game." | **Venn diagrams & two-way tables** organise data. For "or", subtract the overlap: P(A or B) = P(A) + P(B) − P(A and B). |
| 6 | Liam, Sofia | "Liam's final mystery bag held 5 red and 3 blue tokens. He took two tokens without putting the first one back. Sofia said, 'After one red is taken, only 4 reds and 7 tokens are left.' So P(both red) = 5/8 × 4/7 = 5/14. Case closed, detectives!" | **Without replacement**, the second probability changes because the total goes down. |

**Wonder resolution (shown after Panel 6):** "You voted ___. The sign says 1 in 2, which is 0.5. The real probability is 3/8, which is 0.375. The sign is FALSE — and now you can prove it."

**Illustration brief:** cartoon, globally inclusive characters in matching detective-badge lanyards; festival stalls with landmark motifs; panel images 16:9, `public/assets/images/story/panel1–6.png` (same paths as the reference).

---

## 7. Phase 3 — Simulation Design (Detailed)

Every station follows the same learn-first micro-cycle:

```
CONCEPT CARD (narrated, worked example)  →  TRY IT (interactive rounds)  →  CHECKPOINT (1 random question)
```

### 7.1 Station A — "Chance Machine" (Concrete)

**Concept Card (narrated):**
"Theoretical probability is what should happen. Experimental probability is what actually happens when you run trials. The more trials you run, the closer the experimental result gets to the theoretical one."

**Visual:**
- Left: the device — **coin**, **dice**, **spinner** (randomized 4–10 sectors, randomized colours) or **marble bag** (randomized counts)
- Right: live **Relative Frequency Chart** (SVG line chart): x-axis = number of trials (log-style ticks 1–1,000), y-axis = 0–1; amber line = experimental; dashed cyan line = theoretical
- Below: **Results tally** — counts, fraction, decimal, percentage

**Interaction:**
1. **Predict:** "In 100 spins, how many golds do you expect?" (number input) — introduces expected frequency
2. **Run:** buttons `×1`, `×10`, `×100`, `×1,000` (animated for ×1 and ×10; batched with a fast counter for ×100/×1,000)
3. **Compare:** prediction vs actual; Dicey comments on the gap
4. **Reset & try another device**

**Rounds (each randomized):**
| Round | Device | Target event | Teaching point |
|---|---|---|---|
| 1 | Coin | Heads | Equally likely outcomes; small runs are "streaky" |
| 2 | Dice | Rolling a six (or a randomized face set, e.g. "a prime number") | Theoretical 1/6 vs early wild swings |
| 3 | Spinner | Randomized colour (e.g. 3 of 8 sectors gold) | Unequal colour counts; prediction = n × P |
| 4 | Biased spinner (hidden weights) | "Is this spinner fair?" | Use 1,000 trials as evidence of bias |

**Checkpoint (random):** e.g. "A fair dice is rolled 300 times. About how many times would you expect a 4?" (Answer: 50)

**Feedback:** correct prediction within ±10% → "Sharp prediction, detective!"; outside → "Close the gap — run more trials and see where it settles."

### 7.2 Station B — "Outcome Mapper" (Pictorial)

**Concept Card (narrated):**
"A sample space is the list of every possible outcome. Tree diagrams, grids, tables and Venn diagrams help you count outcomes without missing any or counting any twice."

**Rounds (each randomized):**
| Round | Visual | Interaction | Teaching point |
|---|---|---|---|
| 1 | **Tree builder** — two coins | Drag outcome labels (H/T) onto empty branches; branch probabilities auto-fill | 4 outcomes, each 1/4 |
| 2 | **Tree builder** — coin + spinner/dice (randomized) | Fill branches, then tap all leaves matching the event | Multiply along branches |
| 3 | **Two-dice 6×6 grid** | Event card (e.g. "sum is 8", "a double", "product is even"); tap matching cells; count shown live | Not all sums are equally likely (sum 7 = 6/36) |
| 4 | **Venn / two-way table sorter** | 12–20 festival-visitor cards (randomized attributes) dragged into Venn regions or table cells; then answer one probability | Overlap; reading totals |

**Distractor/feedback design:**
- Wrong cell taps glow rose and shake; correct glow emerald
- Missing cells after submit pulse amber ("You missed 2 outcomes")
- Tap-tap fallback for all drag interactions (accessibility)

**Checkpoint (random):** e.g. "Two fair dice are rolled. What is the probability the sum is 10?" (3/36 = 1/12)

### 7.3 Station C — "Rule Forge" (Abstract)

**Concept Card (narrated):**
"Every probability problem uses a rule. For not, subtract from one. For or with no overlap, add. For or with an overlap, add then subtract the overlap. For and with independent events, multiply. Without replacement, change the second fraction."

**Visual:**
```
Step 1 — Which rule?   [ 1 − P(A) ] [ P(A) + P(B) ] [ P(A) + P(B) − P(A and B) ] [ P(A) × P(B) ] [ P(A) × P(B | A) ]
Step 2 — Fill it:      P(A and B) =  [ 3/5 ]  ×  [ ___ ]  =  [ ___ ]
```

**Interaction:**
- Step 1: pick the rule card (wrong pick → hint explaining why that rule doesn't fit, e.g. "These events can happen together, so you can't just add.")
- Step 2: enter values using the **Fraction Pad** (numerator/denominator, plus decimal and % tabs)
- Answers accepted in any equivalent form; non-simplified fractions get a gentle "Correct! Can you simplify?" nudge for bonus XP

**Rounds (each randomized, rule rotated):**
| Round | Rule | Example |
|---|---|---|
| 1 | Complement | P(rain tomorrow in Sydney) = 0.35. P(no rain) = ? |
| 2 | Mutually exclusive "or" | A card from 1–20: P(less than 4 or greater than 17) = 3/20 + 3/20 = 3/10 |
| 3 | Overlap "or" | Card 1–20: P(even or multiple of 5) = 10/20 + 4/20 − 2/20 = 3/5 |
| 4 | Independent "and" | P(Tokyo train on time) = 9/10, P(sunny) = 3/5 → 27/50 |
| 5 | Without replacement | 5 red, 3 blue; P(both red) = 5/8 × 4/7 = 5/14 |

ElevenLabs narrates each problem statement when displayed (via spoken-form conversion — see Section 9.6).

**Checkpoint (random):** one problem from a randomly chosen rule.

---

## 8. Phase 4 — Question Bank (100 Procedurally Generated Questions)

### 8.1 Question Types (10 generators)

| Type | Description | Example (one random instance) | Answer format |
|---|---|---|---|
| Q1 | Single-event theoretical probability | A bag has 4 green, 6 yellow and 2 purple marbles. P(yellow)? | Fraction Pad / MCQ |
| Q2 | Complement | P(Mike's team wins) = 0.62. What is P(not winning)? | Decimal / fraction |
| Q3 | Sample space & two-dice grid | Two fair dice are rolled. P(sum = 9)? | Grid tap + fraction |
| Q4 | Tree diagram — independent "and" | P(Yuki's train on time) = 4/5, P(sunny) = 2/3. P(both)? | Tree fill + fraction |
| Q5 | "Or" — mutually exclusive and overlap | Card from 1–30: P(multiple of 3 or multiple of 5)? | Fraction |
| Q6 | Two-way table | (Table of 60 visitors by transport × session) P(bus and afternoon)? | MCQ / fraction |
| Q7 | Venn diagram | 50 students: 28 chess, 19 robotics, 8 both. P(neither)? | Fraction |
| Q8 | Experimental probability / relative frequency | Carlos flips a coin 80 times: 46 heads. Relative frequency of heads? Is the coin likely biased? | Fraction + reasoning MCQ |
| Q9 | Expected frequency & fairness | Spinner P(star) = 1/5. Expected stars in 250 spins? / Is this game fair? | Number / MCQ |
| Q10 | Without replacement (dependent, multi-step) | Box: 6 cyan, 4 amber pens. Two taken without replacement. P(one of each colour)? | Fraction |

**Mixed formats inside generators:** each generator can render as **MCQ** (4 options), **Fraction Pad entry**, **True/False misconception check** (e.g. "Sofia says rolling a 6 is less likely after three 6s in a row. True or false?"), or **interactive visual** (tap grid / fill tree). Format is chosen randomly per instance, weighted by difficulty.

### 8.2 Distribution per Session (worlds × types)

| World | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Q8 | Q9 | Q10 | Easy/Med/Hard |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 London | 6 | 4 | | | | | | | | | 7 / 3 / 0 |
| 2 New York | 3 | 3 | 4 | | | | | | | | 6 / 4 / 0 |
| 3 Paris | 2 | 2 | 6 | | | | | | | | 4 / 5 / 1 |
| 4 Tokyo | | 2 | 2 | 6 | | | | | | | 3 / 5 / 2 |
| 5 Sydney | 2 | | | 2 | 6 | | | | | | 3 / 5 / 2 |
| 6 Cairo | | 2 | | | 2 | 6 | | | | | 2 / 5 / 3 |
| 7 Rio | | | | | 2 | 2 | 6 | | | | 2 / 5 / 3 |
| 8 Cape Town | | | | 2 | | | 2 | 6 | | | 2 / 4 / 4 |
| 9 Mumbai | | | | | | 2 | | 2 | 6 | | 1 / 4 / 5 |
| 10 Reykjavik | | | | 1 | 1 | | 1 | 1 | 1 | 5 | 0 / 3 / 7 |
| **TOTAL** | **13** | **13** | **12** | **11** | **11** | **10** | **9** | **9** | **7** | **5** | **30 / 43 / 27** |

Each world has a **focus type (6)** plus **review of earlier types (4)** — built-in spaced retrieval. Question order within a world is shuffled.

### 8.3 Number Ranges by Difficulty

| Difficulty | Sample space | Denominators | Steps | Representations |
|---|---|---|---|---|
| Easy (1) | ≤ 12 outcomes | ≤ 12 | 1 | Single list, bag, spinner, one die |
| Medium (2) | ≤ 36 outcomes; tables ≤ 60 | ≤ 60 | 2 | Two-stage tree, 6×6 grid, table, Venn |
| Hard (3) | ≤ 200 totals | ≤ 200 | 3+ | 3-stage tree, without replacement, overlap + complement, fairness judgement |

### 8.4 Randomization Requirements (mandatory)

1. **Every question is generated**, not picked from a fixed list. Each generator randomizes: numbers, character name, city/context, object (marbles, tokens, cards, spinners, pens, tickets), event wording, representation, answer format and option order.
2. **Per-session seed** from `crypto.getRandomValues`; stored so a resumed session shows the *same* in-progress world, but a **new session** or **world retry** creates fresh questions.
3. **No duplicates** within a session (each question has a numeric signature; duplicates are regenerated).
4. **Validity guards:** probabilities in [0, 1]; fractions computed with integers (no floating-point error); totals add up; distractors unique and ≠ correct answer.
5. **Misconception-driven distractors** (see 8.5) — every MCQ wrong option represents a real student error.
6. Simulation station rounds and checkpoint questions are also randomized.

### 8.5 Misconceptions Targeted (distractor sources)

| Misconception | Example distractor |
|---|---|
| Adding instead of multiplying for "and" | 4/5 + 2/3 instead of 4/5 × 2/3 |
| Forgetting to subtract the overlap in "or" | 28/50 + 19/50 = 47/50 |
| Not reducing the total without replacement | 5/8 × 5/8 instead of 5/8 × 4/7 |
| Gambler's fallacy | "A 6 is due after many non-6s" (True/False) |
| All sums of two dice equally likely | P(sum 7) = 1/11 |
| Ratio vs probability confusion | 4:6 read as 4/6 instead of 4/10 |
| Using experimental as exact theory | "46/80 heads means the coin's P(heads) is exactly 0.575" |
| Complement error | 1 − 0.62 = 0.48 |
| Probability greater than 1 | 9/7 (flagged instantly: "A probability can't be more than 1!") |

### 8.6 Global Context — Names, Places & Objects

**Names (global set):** John, Mike, Sarah, Emma, Liam, Sofia, Noah, Aisha, Carlos, Yuki, Priya, Ravi, Chloe, Diego, Fatima, Lucas, Mei, Omar, Hannah, Kenji

**Cities/landmarks:** London, New York, Paris, Tokyo, Sydney, Cairo, Rio de Janeiro, Cape Town, Mumbai, Reykjavik

**Contexts:** festival game stalls (points, tokens, prizes — **never money or betting**), sports (football, cricket, basketball), weather forecasts, train/bus punctuality, school clubs and surveys, raffle-style draws of named tokens, card games with numbered cards (1–N, not playing-card gambling framing), science-club experiments

**Content guardrail:** no gambling, wagering, lotteries or money stakes; "fair game" means fair **points** at a school-fair stall.

### 8.7 Language & Notation Requirements

- Notation: `P(A)`, `P(not A)` (with `P(A′)` shown as an alternative), `P(A and B)`, `P(A or B)`
- Fractions in simplest form by default; decimals to up to 3 d.p.; percentages to 1 d.p.
- Global display toggle in the bottom bar: **Fraction / Decimal / %** (replaces the reference's 12h/24h toggle)
- "Dice" used for both singular and plural (global English); "die" accepted in teacher-facing copy
- British/US spelling neutral where possible ("favourable" in UI copy, matching Singapore/UK; configurable string file)

---

## 9. Gamification Design

### 9.1 Reward System

- **Stars (⭐):** per 10-question world — 3 stars ≥9/10, 2 stars ≥7/10, 1 star ≥6/10 (unlock gate)
- **XP:** 10 XP correct first try | 7 XP second try | 5 XP after a hint | +2 XP "Simplify bonus" (answered in simplest form)
- **Streak 🔥:** consecutive correct answers
- **Streak Bonus:** +5 XP per correct answer when streak ≥ 5
- **Total stars display:** `x / 30 Stars` (same as reference)

### 9.2 Badges (8 Unlockable)

| Badge | Condition |
|---|---|
| 🕵️ **"Chance Detective"** | Complete Wonder + Story phases |
| 🧪 **"Lab Scientist"** | Complete all 3 Simulation stations |
| 📈 **"Law of Large Numbers"** | Run a 1,000-trial simulation in Station A |
| 🌳 **"Tree Climber"** | 5 correct tree-diagram (Q4) questions |
| ⭕ **"Venn Master"** | 5 correct Venn / two-way table (Q6/Q7) questions |
| 💎 **"Perfect Odds"** | 10/10 in any world |
| 🔥 **"Streak Star"** | Streak of 10 |
| 🌍 **"Global Ranger"** | Complete all 6 phases (lesson complete badge) |

Bottom bar shows `Badges: n/8` (same as reference).

### 9.3 Feedback Mechanics

**✅ Correct:**
- Bounce animation on answer card; Dicey celebrates (dice-roll spin)
- ElevenLabs celebration audio, e.g. "Case solved! Your probability is spot on!"
- XP floats up (+10 / +7 / +5, +2 simplify bonus)
- Streak counter increments

**❌ Incorrect — Attempt 1:**
- Gentle shake + ElevenLabs: "Not quite, detective. Check your evidence again."
- **Hint 1 (concept nudge)** — targeted at the detected misconception when the wrong answer matches a known distractor (e.g. "These events can both happen. Did you subtract the overlap?")

**❌ Incorrect — Attempt 2:**
- **Hint 2 (visual)** — the diagram highlights favourable outcomes: tree branches glow, grid cells light up, Venn region fills
- ElevenLabs: "Look at the highlighted outcomes. Count them, then compare with the total."

**❌ Incorrect — Attempt 3:**
- Worked solution revealed step by step (animated), read aloud by Alice
- No penalty; question counts as attempted

No negative scoring. Encouragement-first always.

### 9.4 World Map (IntelliPlay™ — The Festival World Tour)

| # | World | Landmark motif | Focus | Theme colour |
|---|---|---|---|---|
| 1 | 🇬🇧 **London Marble Market** | Big Ben | Single events from bags & spinners | `#3b82f6` |
| 2 | 🇺🇸 **New York Spinner Square** | Times Square lights | Complements + sample spaces | `#06b6d4` |
| 3 | 🇫🇷 **Paris Dice Café** | Eiffel Tower | Two-dice grids | `#14b8a6` |
| 4 | 🇯🇵 **Tokyo Shinkansen Forecast** | Bullet train & Mt Fuji | Tree diagrams, independent events | `#a855f7` |
| 5 | 🇦🇺 **Sydney Harbour Cards** | Opera House | "Or" — exclusive & overlapping | `#f59e0b` |
| 6 | 🇪🇬 **Cairo Survey Bazaar** | Pyramids | Two-way tables | `#eab308` |
| 7 | 🇧🇷 **Rio Carnival Venn Parade** | Christ the Redeemer | Venn diagrams | `#10b981` |
| 8 | 🇿🇦 **Cape Town Trial Lab** | Table Mountain | Experimental probability | `#ec4899` |
| 9 | 🇮🇳 **Mumbai Cricket Predictor** | Gateway of India | Expected frequency & fairness | `#6366f1` |
| 10 | 🇮🇸 **Reykjavik Northern Lights Draw** | Harpa & aurora | Without replacement + mixed mastery | `#38bdf8` |

**Unlock gate:** ≥6/10 in a world unlocks the next. **3 stars** unlocks a hidden **Bonus Case** (3 extra Hard questions).

### 9.5 Mascot — "Dicey" (Chance Detective Companion)

- **Character:** a friendly cube-shaped robot whose face is a dice face (pips rearrange into expressions), wearing a tiny detective cap
- **Mood states:** idle | curious | happy | thinking | celebrating | encouraging (same set as reference)
- **Signature move:** rolls itself on correct answers; pips form "?" when thinking
- **Appearances:** Intro banner, Wonder, Story, every station, feedback, Reflect
- **Voice:** all Dicey lines via ElevenLabs Alice (pre-generated)

---

## 10. Audio & Narration Design

Fully aligned with `audio_generation_pipeline.md`.

### 10.1 Pipeline Summary

- **Voice provider:** ElevenLabs
- **Voice:** Alice (Clear, Engaging Educator) — ID `Xb7hH8MSUJpSbSDYk0k2`
- **Model:** `eleven_multilingual_v2`
- **Pre-generation:** `scripts/generate_audio.js` → static `.mp3` in `public/assets/audio/` (all fixed narration: intro, wonder, story, concept cards, station instructions, feedback lines, reflect)
- **Dynamic fallback:** practice and checkpoint questions are generated at runtime, so their audio is requested on demand through the `/api/elevenlabs` proxy and cached in memory for the session
- **Mapping:** auto-generated `src/utils/audioMap.js` (exact display text → file path)
- **Cleanup:** `scripts/clean_audio.js` removes orphaned files
- **Playback:** `narrate(segments)` sequential queue with `currentQueue` symbol; `stopNarration()` on unmount; eager preload of segment `i+1`
- **SFX:** Web Audio API tones via `playSFX()` (click, correct, wrong, spin, dice-roll, coin-flip) — same as the reference

### 10.2 Content Policy — Paragraphs & Questions ONLY

> **IMPORTANT:** Audio is generated ONLY for paragraph/story text, concept-card explanations, instructions, feedback and question text. Titles, headings, world names, badge names, button labels and section labels are **never** narrated.

### 10.3 Speech Styles Mapped to ElevenLabs Settings

| Style | Stability | Similarity Boost | Style | Speaker Boost | Use case |
|---|---|---|---|---|---|
| `celebration` | 0.12 | 0.45 | 0.75 | ✅ | Badge unlock, world complete, case solved |
| `encouragement` | 0.16 | 0.50 | 0.65 | ✅ | Retry feedback, hints |
| `question` | 0.20 | 0.55 | 0.55 | ✅ | Practice & checkpoint questions |
| `emphasis` | 0.16 | 0.50 | 0.60 | ✅ | Key vocabulary, rules |
| `thinking` | 0.24 | 0.60 | 0.35 | ✅ | Wonder hook, Dicey thinking, reflect |
| `statement` / `instruction` | 0.20 | 0.55 | 0.50 | ✅ | Story panels, concept cards, station steps |

### 10.4 Narration Script Examples

**Phase 1 (Wonder) — think() / ask()**
> think("At the World Youth Games Festival, a stall sign says: 'Spin the Golden Spinner — win 1 in every 2 spins!'")
> ask("The spinner has 8 equal sections. Only 3 of them are gold. Is the sign telling the truth?")

**Phase 2 (Story, Panel 3) — say() / emphasize()**
> say("Mike spun 20 times and got gold 11 times. 'That's 11/20 — more than half! The sign is right!'")
> emphasize("Yuki shook her head. 'Twenty spins is not enough evidence.'")

**Phase 3 (Station A) — instruct()**
> instruct("Make a prediction first. Then run the trials and watch the line on the chart.")

**Phase 4 (Correct) — celebrate()**
> celebrate("Case solved! Your probability is spot on!")

**Phase 5 (Reflect) — think()**
> think("Design your own fair festival game. What is the chance of winning, and how do you know it's fair?")

### 10.5 Strict 1:1 Parity Rule

Every narrated string in `narration.js` must match the on-screen UI text **exactly** (same words, punctuation, capitalisation). Any UI text change requires updating both `generate_audio.js`'s `phrases` array and `narration.js`. An automated parity check runs in CI (TRD §16).

### 10.6 Spoken-Form Rule for Mathematical Notation (new for this module)

Probability text contains symbols that TTS reads badly ("3/8" → "three slash eight", "P(A)" → "P open bracket A"). To keep **1:1 display parity** *and* natural speech:

- The **display text** remains the key in `audioMap.js` and in `narration.js` (parity preserved)
- At the moment audio is requested (both in `generate_audio.js` and in the dynamic fallback), a shared `toSpokenText()` function converts notation to words: `3/8` → "three eighths", `11/20` → "eleven twentieths", `P(not A)` → "the probability of not A", `0.375` → "zero point three seven five", `37.5%` → "thirty-seven point five percent", `×` → "times", `−` → "minus"
- Both the script and the runtime import the **same** function, so pre-generated and dynamic audio always sound identical

---

## 11. UX & Visual Design Requirements

### 11.1 Visual Theme (strict match to the live reference build)

| Token | Value | Usage |
|---|---|---|
| Page background | `#0c0e28` + two radial gradients (as in reference `index.css`) | `body` |
| Card / panel | `#191c4d` | All cards, pills, bars |
| Card hover | `#232766` | Buttons, pills |
| Border | `#2e337d` (cards), `#1e2259` (top/bottom bars) | All outlines |
| Primary accent | Amber `#fbbf24` / yellow `#fde047` | Titles, CTA gradient, stars, XP |
| Secondary accents | Orange-400 (streak, subtitle), cyan-400 (theory line, toggles), purple-400 (badges), emerald-400 (correct), rose-400 (wrong) | |
| Glass panel | `rgba(25,28,77,0.85)` + `backdrop-filter: blur(16px)` | Modals, overlays |
| Fonts | **Fredoka** (headings, buttons), **Nunito** (body) | Same Tailwind font families |
| Brand mark | Gold rounded-square logo button with 🎲 (reference uses ⏰) | Top bar |
| Title | "ChanceQuest" + `Grade 8` mono pill | Top bar & intro |

**Floating background:** reuse `FloatingNumbersBackground.jsx` with a probability symbol set: `1/2`, `3/8`, `P(A)`, `0.25`, `75%`, `1/6`, `n(S)`, `∩`, `∪`, `A′`, `0`, `1`, `🎲`, `🪙`, `🃏`, `🎯`, `×`, `+`, `36`, `1/36`, `0.5`, `H`, `T`, etc.

### 11.2 Layout Structure (mirrors reference exactly)

- **Top bar (sticky, `ProgressMap.jsx`):** logo button | Home pill | "ChanceQuest · Grade 8" | 6-step phase tracker (Intro, Wonder, Story, Simulate, Practice, Reflect) | audio toggle
- **Main area:** phase content, `max-w-[1350px]`, centred, animated transitions
- **Bottom bar (fixed, `BottomNavBar.jsx`):** ⚡ XP pill | 🔥 Streak pill | ⭐ `x/30 Stars` | 🏅 `Badges: n/8` | **Fraction/Decimal/% toggle** (in place of 12H/24H)
- **Intro screen:** category pill → huge amber title → orange subtitle → mascot speech banner → 5 phase cards → gold "Begin" CTA → 3 feature pills (identical structure to reference `IntroScreen.jsx`)

### 11.3 Primary Visual Components

| Component | Description |
|---|---|
| Spinner | SVG with N sectors, colours, animated spin with ease-out to a random result |
| Dice | 3D-ish CSS cube or SVG face with pips; tumble animation |
| Coin | CSS 3D flip (heads/tails faces) |
| Marble bag / jar | SVG jar with coloured marbles; drawn marble animates out |
| Relative Frequency Chart | SVG line chart: experimental (amber) vs theoretical (dashed cyan) |
| Tree Diagram | SVG; branches labelled with outcomes and probabilities; leaves show products |
| Sample Space Grid | 6×6 tappable grid (generalised to m×n) |
| Two-Way Table | Styled table with row/column totals; cells highlightable |
| Venn Diagram | SVG two-circle Venn with region counts; regions highlightable/tappable |
| Probability Scale | 0–1 horizontal bar with "impossible → certain" labels; marker animates to value |
| Fraction Pad | Large numerator/denominator keypad + Decimal and % tabs |

### 11.4 Accessibility

- Minimum 44×44 px tap targets
- WCAG AA contrast on the dark theme (checked on `#191c4d` cards)
- Keyboard navigation for all interactions (Tab/Enter/arrow keys on grids)
- Every drag interaction has a tap-tap alternative
- Colour is never the only signal: outcomes also carry text labels/patterns (colour-blind-safe spinners)
- `prefers-reduced-motion`: spinner/dice animations shortened to fades
- No mandatory timer
- Narration toggle always visible; all narrated text also on screen

### 11.5 Responsive Design

- Primary: desktop (1024 px+) and tablet (768 px+) — classroom context
- Mobile (375 px+): single-column stacking; chart below device in Station A; Venn/table scroll horizontally inside their own container

---

## 12. Content Requirements

### 12.1 Simulation Visuals
- Devices: coin, dice, spinner (4–10 sectors), marble bag (2–4 colours)
- Chart supports up to 1,000 trials with smooth redraw (batched)
- Tree diagrams: up to 3 stages × 3 branches
- Venn: two sets with universal set count; two-way tables up to 3×3 plus totals

### 12.2 Question Bank Coverage
- 10 generators × multiple templates each (minimum **8 templates per generator**, ≥80 templates total) so wording varies widely
- 100 questions generated per session following the Section 8.2 distribution
- Fresh generation on new session and on world retry

### 12.3 Word Problem Templates (samples)

**Single event:**
> "[Name] has a bag with [a] [colour1], [b] [colour2] and [c] [colour3] [objects]. [He/She/They] picks one without looking. What is the probability it is [colourX]?"

**Independent "and":**
> "At the [City] stall, the probability that [Name]'s [event1] is [p1]. The probability that [event2] is [p2]. The events are independent. What is the probability that both happen?"

**Without replacement:**
> "A box contains [a] [colour1] and [b] [colour2] [objects]. [Name] takes two, one after the other, without replacement. What is the probability that [event]?"

**Fairness:**
> "In [Name]'s stall game, a player scores [x] points if the spinner lands on [colour] and [y] points otherwise. Is the game fair? Explain using probability."

### 12.4 Audio Script Parity
Every narrated on-screen string matches `narration.js` exactly; spoken-form conversion applies only at TTS request time (Section 10.6).

---

## 13. Success Criteria (v1.0)

| Criterion | Target |
|---|---|
| 100 questions generated per session, valid and non-duplicated | ✅ Required |
| 10,000-session generator test: zero invalid probabilities / duplicate sets | ✅ Required |
| All 3 simulation stations (with concept cards & checkpoints) functional | ✅ Required |
| Practice locked until Simulate complete (learn-first) | ✅ Required |
| All 6 phases navigable end-to-end | ✅ Required |
| XP, stars, streak, 8 badges working | ✅ Required |
| 10-world progression and bonus cases correct | ✅ Required |
| ElevenLabs audio for all fixed narration (pre-generated) | ✅ Required |
| Dynamic audio for generated questions via proxy | ✅ Required |
| Spoken-form conversion for all notation | ✅ Required |
| Responsive (mobile / tablet / desktop) | ✅ Required |
| Loads < 3 s (Vite production build) | ✅ Required |
| WCAG AA | ✅ Required |
| UI visually indistinguishable in structure from grade5-time-intervals.vercel.app | ✅ Required |
| Works when hosted under the intelliasg.com course sub-path | ✅ Required |

---

## 14. Out of Scope (v1.0)

- Teacher dashboard / backend analytics
- Student accounts / cross-device persistence
- Multiplayer or class competitions
- Formal conditional probability notation `P(B | A)` beyond the without-replacement context
- Permutations & combinations (nCr) — reserved for an advanced module
- Probability distributions, binomial models
- Printable worksheets

---

**Document Version:** 1.0 | December 2026
**Product:** Intellia — Grade 8 Math, Probability Problem Solving
**Lesson Title:** ChanceQuest — The Golden Spinner Mystery
**Curriculum:** Global Grade 8 Mathematics (Common Core, Singapore MOE, UK KS3, Cambridge Lower Secondary, Australian Curriculum, CBSE/ICSE, IB MYP cross-aligned)
**Reference UI:** https://grade5-time-intervals.vercel.app/
**Reference Repo:** https://github.com/p1pachare-cloud/Grade5-Time-Intervals
**Audio Pipeline:** ElevenLabs (Alice, `Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`) — per `audio_generation_pipeline.md`
**Parent Course Page:** https://intelliasg.com/courses/grade-3-math
**Lesson URL:** https://intelliasg.com/courses/grade-3-math/lessons/probability-problem-solving/
