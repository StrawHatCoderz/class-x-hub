---
title: "Optional: where the mode sits in the modal class"
linkTitle: "Optional · Where the mode sits"
navTitle: "Optional · Where the mode sits"
crumb: "Optional · Where the mode sits"
weight: 35
date: 2026-12-13T11:00:00+05:30
eyebrow: "Ch 13 · Statistics · Optional"
lead: "Guess where the mode will land before you calculate. Then use the guess to catch mistakes."
toc: true
---

## Optional: Where the mode sits

Optional. Read it after the Mode lesson. It uses the same formula.
{.source-line}

### Concept

The mode formula gives you one number inside the modal class. This lesson shows a quick way to **guess** where that number will be, so you can check your answer in 5 seconds.

#### 1. The crowd leans towards the taller neighbour

Picture the bars of a graph. The modal class is the tallest bar. The two bars next to it are its neighbours. The mode does not sit in the exact middle of the tallest bar. It **leans towards the taller neighbour**, like a crowd drifting towards the busier side.

<figure class="diagram">
<svg viewBox="0 0 420 200" role="img" aria-labelledby="st3bt">
<title id="st3bt">A modal class drawn as a strip with the mode marked in the middle, the lower half and the upper half</title>
<text class="dg-label" x="40" y="36">Neighbours equal: middle</text>
<rect class="dg-panel" x="40" y="46" width="340" height="14"/>
<circle class="dg-o" cx="210" cy="53" r="8"/>
<text class="dg-label" x="40" y="88">Class before is taller: lower half</text>
<rect class="dg-panel" x="40" y="98" width="340" height="14"/>
<circle class="dg-o" cx="110" cy="105" r="8"/>
<text class="dg-label" x="40" y="140">Class after is taller: upper half</text>
<rect class="dg-panel" x="40" y="150" width="340" height="14"/>
<circle class="dg-o" cx="310" cy="157" r="8"/>
<text class="dg-note" x="40" y="188" text-anchor="middle">l</text>
<text class="dg-note" x="380" y="188" text-anchor="middle">l + h</text>
</svg>
<figcaption><b>The modal class as a strip.</b> The dot is the mode. It slides towards the taller neighbour.</figcaption>
</figure>

#### 2. The three cases

| Compare f₀ and f₂ | The mode is |
|---|---|
| f₀ = f₂ | exactly in the **middle** of the class |
| f₀ is bigger (class before is taller) | in the **lower half**, closer to l |
| f₂ is bigger (class after is taller) | in the **upper half**, closer to the upper limit |

Remember: f₀ is the class **before**, f₂ is the class **after**. Bigger on the lower side means the mode is on the lower side.

{{< callout type="tip" title="The 3-step check" >}}
1. Write f₀ and f₂.
2. Decide which is bigger. That tells you the half.
3. Find the middle of the modal class. Your answer must be below it (lower half) or above it (upper half).

If it is on the wrong side of the middle, you have swapped f₀ and f₂.
{{< /callout >}}

#### 3. Examples: guess first, then calculate

For each one: find the modal class, compare f₀ and f₂, make a guess, then use the formula.

##### Example A: neighbours equal

| Class | 0–10 | 10–20 | 20–30 | 30–40 |
|---|---|---|---|---|
| f | 6 | 14 | 6 | 4 |

- Modal class 10–20. f₀ = 6, f₂ = 6. Equal, so guess the **middle**, 15.
- Mode = 10 + [(14 − 6) ÷ (28 − 6 − 6)] × 10 = 10 + 8/16 × 10 = **15**. The guess was right.

##### Example B: class before is taller

| Class | 0–10 | 10–20 | 20–30 | 30–40 |
|---|---|---|---|---|
| f | 3 | 9 | 16 | 4 |

- Modal class 20–30. f₀ = 9, f₂ = 4. f₀ is bigger, so guess the **lower half**, below 25.
- Mode = 20 + [(16 − 9) ÷ (32 − 9 − 4)] × 10 = 20 + 7/19 × 10 = **23.68**. It is below 25, as guessed.

##### Example C: class after is taller

| Class | 10–20 | 20–30 | 30–40 | 40–50 | 50–60 |
|---|---|---|---|---|---|
| f | 2 | 6 | 15 | 12 | 5 |

- Modal class 30–40. f₀ = 6, f₂ = 12. f₂ is bigger, so guess the **upper half**, above 35.
- Mode = 30 + [(15 − 6) ÷ (30 − 6 − 12)] × 10 = 30 + 9/12 × 10 = **37.5**. It is above 35, as guessed.

##### Example D: catching a mistake

A student works on the table of Example C and writes: Mode = 30 + [(15 − 12) ÷ (30 − 12 − 6)] × 10 = 30 + 3/12 × 10 = 32.5.

- The check says the mode must be above 35, because f₂ (12) is bigger than f₀ (6).
- 32.5 is below 35. So something is wrong. The student swapped f₀ and f₂.
- Fix: f₀ = 6 and f₂ = 12 gives 37.5.

#### 4. The same formula, written more simply

You do not need this to answer questions, but it explains the guess. Let d₁ = f₁ − f₀ (how much taller the modal class is than the class before) and d₂ = f₁ − f₂ (than the class after). Then the bottom of the fraction, 2f₁ − f₀ − f₂, is just d₁ + d₂, so

> **Mode = l + [d₁ ÷ (d₁ + d₂)] × h**

The fraction d₁ ÷ (d₁ + d₂) is the share of the class you walk up from l. A taller class before makes d₁ **smaller**, so you walk a **shorter** way and stay in the lower half. A taller class after makes d₂ smaller, so you walk further. The share is always between 0 and 1, so **the mode always stays inside the modal class**. If your answer is outside the class, recheck f₀ and f₂.

### Real-life examples

- **Clinic waiting time:** most patients wait about 24 minutes, a little below the middle of the 20–30 class, because the 10–20 class is much busier than the 30–40 class (Example B).
- **Library visitors by age:** most visitors are about 37 years old, in the upper half of 30–40, because there are more visitors in their forties than in their twenties (Example C).
- **Petrol pump:** with the same number of busy periods on either side of the busiest one, the typical number of cars is right in the middle of the class (Example A).
- **Pocket money:** 10 students get ₹0–50, 18 get ₹50–100, 30 get ₹100–150 and 6 get ₹150–200. The modal class is 100–150, and f₀ = 18 is much bigger than f₂ = 6, so guess the lower half, below ₹125. Mode = 100 + [(30 − 18) ÷ (60 − 18 − 6)] × 50 = 100 + 12/36 × 50 = **₹116.67**. Below ₹125, as guessed.
- **Test marks:** 2 students got 0–10, 5 got 10–20, 14 got 20–30, 12 got 30–40 and 7 got 40–50. The modal class is 20–30, and f₂ = 12 is bigger than f₀ = 5, so guess the upper half, above 25. Mode = 20 + [(14 − 5) ÷ (28 − 5 − 12)] × 10 = 20 + 9/11 × 10 = **28.18**. Above 25, as guessed.

### Practice

This lesson has no new questions. Use the guess on the questions you already have in the Mode lesson.

1. Before you calculate Practice Q2 to Q9 of the Mode lesson, do the 3-step check. Write down which half of the modal class the mode must be in.
2. Calculate the mode with the formula. Is it on the side you guessed?
3. If it is on the wrong side, find the mistake. The usual cause is f₀ and f₂ swapped.
