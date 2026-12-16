# 4.13.07 Money, Decimals, and Fractions — notes (classical layer, Simon Stevin, Plantijn's print shop, Leiden 1585)

Last lesson of Unit 13. Beat: a merchant's price written three ways (Stevin's circled place marks, hundredths, and a whole
and a part out of 100); the wrap closes the unit with the coins Stevin asked for and never saw: Russia's 100-kopeck ruble
(1704) and the U.S. dollar, disme and cent (1792), the first being the silver half disme, about 200 years after *De
Thiende*. The page thread is Mia's party shopping. Standards MA.4.M.2.2 + MA.4.FR.1.2. Week 25 = Q4: scripts only,
AUDIO PENDING until Porter says. Dimensions 4B Ch 13 Lesson 9 photographed: money as decimals, **two decimal places for
money**, cents as hundredths of a dollar; adding and subtracting money; Review 3.

## Drift fixed (bible § 7)
- The Socratic prompt "Why is $0.5 the same as 50 cents?" treated $0.5 as normal money writing. Now the Prove It asks
  "50 cents or 5 cents?" about **$0.50**, and every money box rejects one-digit cents ("Right amount, but money is written
  with two digits after the point"): `OAOKit.asks` items take `money:true`.
- The "One amount, three names" table row "$2.06 = 2 6/100" solved SWYK 1. Now $1.08.
- The table's "watch out" (8 cents vs 8 tenths) was IP Q4 (Kai's $0.08). Now 3 cents vs 3 tenths.
- The checkout's count-up through $4.20 (IP Q1) → count up $4.15 + $0.85 = $5.00.

## Tools
- `OAOKit.placeTray` coin skin, **build** mode (the Price Tag Builder): add or take dollars, dimes, pennies; ready only at
  the target with no ten of one kind (the fewest coins). Then four typed names: $ (money, two digits), cents, whole
  dollars, hundredths. The student types every number; the stacked fraction is shown only after.
- `OAOKit.columnForm` (the Checkout): the add column, then the change column opens (break buttons; $5.00).
- Window objects: `kind:'tray'` with a hundredths column, `note`. Keepsake `halfdisme`.

## IP wall-off (the IP wins)
IP off-limits: Q1 6 dimes 5 pennies ($0.65), $4.20, 308¢, 1 dollar 9 pennies ($1.09) · Q2 2.65 + 1.48, 5.00 − 3.27, 7.30 − 2.85
· Q3 $2.39 + $0.85, change from $5 (5 − 3.24), as a fraction · Q4 Kai's $0.08 vs 8 tenths · Q5 $4.75 + $6.40 + $3.99, from $20,
$5.50. SA: $3.45 + $2.95 from $10, 9/100, 0.6, 0.5 vs 48/100.
Values checked by hand (no "a op b" pattern): 0.65, 4.20, 308, 1.09, 0.08 / 8 tenths: none on the page.
Taught here: Think $3.75 · Your Turn $4.60 · Study It $3.75 + $2.48, $10.00 − $6.23 · Job 2 $0.75 + $3.40, $5.00 − $4.15 ·
fix $4.07 (Leo's $4.7) · video $2.35, $2.35 + $1.89, $10.00 − $4.24 · SWYK $2.06, $1.65 + $0.90 and change from $5 ·
bonus a quarter and a nickel · Prove $0.50. Hint rungs: $5.19, $3.80, $0.55 + $1.20 and $5.00 − $1.75, $3.04,
$2.25 + $0.80 and $5.00 − $3.05.

wall: 2.65 + 1.48 · 5.00 − 3.27 · 5 − 3.27 · 7.30 − 2.85 · 7.3 − 2.85 · 2.39 + 0.85 · 5 − 3.24 · 5.00 − 3.24 · 4.75 + 6.40 · 4.75 + 6.4 · 11.15 + 3.99 · 20 − 15.14 · 20.00 − 15.14
wall-cc: 3.45 + 2.95 · 10 − 6.40 · 10.00 − 6.40 · 10 − 6.4

## IP coverage
| IP section | taught on the page | hands-on job |
|---|---|---|
| Q1 coins → $, cents, fraction | Crew, Key rules + table, video part 1 | Job 1 (Builder), Your Turn |
| Q2 add and subtract money | Study It, video part 2 | Job 2 (Checkout) |
| Q3 total, change, as a fraction | Study It (three names of the change) | Job 2, SWYK 2 |
| Q4 find the mistake (cents vs tenths) | Key "watch out", the "note" window | Job 3 (Leo's $4.7), Prove It |
| Q5 a budget with three prices | Study It (two prices from $10) | SWYK 2 |

## Readiness
Needs: coins as places (13.04), change from a whole (13.05), subtracting hundredths with breaks (13.06), fractions with
denominator 100 (Unit 12).

## Audio
Q4 (week 25): voiced 16 Dec 2026 (Bethany asked for the Unit 13-14 audio).

- Windows: one take each, Stevin and Joost (eleven_multilingual_v2), split with voice.py; every window line has its clip.
- Learn video: Claire narration + Stevin open/close. The narration was re-recorded in spoken form (decimals digit by digit, symbols in words) after the first take misread "200 and 35 more"; the new transcript was compared to the script. Narration transcribed (eleven_scribe_v1, through the connector) for word times, rendered with tools/sparkle/video (assets/video/teacher/g4math-13-07-learn.mp4).
