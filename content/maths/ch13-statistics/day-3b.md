---
title: "Optional: where the mode sits in the modal class"
linkTitle: "Optional · Where the mode sits"
navTitle: "Optional · Where the mode sits"
crumb: "Optional · Where the mode sits"
weight: 35
date: 2026-12-13T11:00:00+05:30
eyebrow: "Ch 13 · Statistics · Optional"
lead: "Why the mode formula gives the answer it does. Not needed for the exam, but it makes the formula easy to remember."
toc: true
---

## T3b · Where the mode sits

Optional. Read it after the Mode lesson.
{.source-line}

### Concept

The mode formula can be written in a simpler way. Let

- **d₁ = f₁ − f₀**: how much taller the modal class is than the class **before** it.
- **d₂ = f₁ − f₂**: how much taller the modal class is than the class **after** it.

Then 2f₁ − f₀ − f₂ = d₁ + d₂, so

> **Mode = l + [d₁ ÷ (d₁ + d₂)] × h**

#### 1. Read it as a share of the class

The modal class is h wide. The mode sits d₁ ÷ (d₁ + d₂) of the way up from the lower limit. The mode is pulled towards the side where the **neighbouring class is taller**, because that neighbour holds more of the crowd.

| Neighbours | What it means | Where the mode sits |
|---|---|---|
| f₀ = f₂ | both neighbours are equally tall, so d₁ = d₂ | exactly in the middle: l + h/2 |
| f₀ > f₂ | the class **before** is taller, so d₁ is smaller | in the lower half, nearer l |
| f₂ > f₀ | the class **after** is taller, so d₂ is smaller | in the upper half, nearer l + h |

<figure class="diagram">
<svg viewBox="0 0 420 200" role="img" aria-labelledby="st3bt">
<title id="st3bt">A modal class drawn as a strip with the mode marked in the middle, the lower half and the upper half</title>
<text class="dg-label" x="40" y="36">f₀ = f₂: middle</text>
<rect class="dg-panel" x="40" y="46" width="340" height="14"/>
<circle class="dg-o" cx="210" cy="53" r="8"/>
<text class="dg-label" x="40" y="88">f₀ taller: lower half</text>
<rect class="dg-panel" x="40" y="98" width="340" height="14"/>
<circle class="dg-o" cx="110" cy="105" r="8"/>
<text class="dg-label" x="40" y="140">f₂ taller: upper half</text>
<rect class="dg-panel" x="40" y="150" width="340" height="14"/>
<circle class="dg-o" cx="310" cy="157" r="8"/>
<text class="dg-note" x="40" y="188" text-anchor="middle">l</text>
<text class="dg-note" x="380" y="188" text-anchor="middle">l + h</text>
</svg>
<figcaption><b>The modal class as a strip.</b> The dot is the mode. It slides towards the taller neighbour.</figcaption>
</figure>

#### 2. Three facts that follow

1. **The mode always stays inside the modal class.** d₁ ÷ (d₁ + d₂) is between 0 and 1, so the answer is between l and l + h. If your answer falls outside the class, recheck f₀ and f₂.
2. **The class size h only stretches the answer.** The share stays the same, and a wider class gives a wider spread. This is why you multiply by h at the end.
3. **Only the gaps matter, not the heights.** Adding the same number to f₀, f₁ and f₂ leaves d₁ and d₂ unchanged, so it leaves the mode unchanged.

{{< callout type="tip" title="Use it as a check" >}}
After you find a mode, compare f₀ and f₂. If f₀ is taller, your mode must be in the lower half of the class. If f₂ is taller, it must be in the upper half. If it is not, you have swapped f₀ and f₂.
{{< /callout >}}

### Real-life examples

- **Clinic waiting time (lower half):** 32 patients were timed.

  | Minutes | 0–10 | 10–20 | 20–30 | 30–40 |
  |---|---|---|---|---|
  | Patients | 3 | 9 | 16 | 4 |

  The modal class is 20–30. d₁ = 16 − 9 = 7 and d₂ = 16 − 4 = 12, so the share is 7/19, less than half. Mode = 20 + 7/19 × 10 = **23.68 minutes**. The class before (9) is much taller than the class after (4), so the mode sits in the lower half.
- **Library visitors by age (upper half):** 40 visitors were counted.

  | Age (years) | 10–20 | 20–30 | 30–40 | 40–50 | 50–60 |
  |---|---|---|---|---|---|
  | Visitors | 2 | 6 | 15 | 12 | 5 |

  The modal class is 30–40. d₁ = 15 − 6 = 9 and d₂ = 15 − 12 = 3, so the share is 9/12 = 3/4. Mode = 30 + 3/4 × 10 = **37.5 years**. The class after (12) is taller than the class before (6), so the mode sits in the upper half.
- **Petrol pump arrivals (middle):** the number of cars arriving in each 10-minute period was counted.

  | Cars | 0–10 | 10–20 | 20–30 | 30–40 |
  |---|---|---|---|---|
  | Periods | 6 | 14 | 6 | 4 |

  The modal class is 10–20 and both neighbours have f = 6. So d₁ = d₂ = 8, the share is 1/2, and Mode = 10 + 1/2 × 10 = **15 cars**, exactly the middle of the class.

### Practice

This lesson has no new questions. Use it to check your answers from the Mode lesson.

1. For Exercise 13.2 Q5 (runs scored), compare f₀ and f₂ before you calculate. Say which half of the modal class the mode must be in, then check with the formula.
2. Do the same for Exercise 13.2 Q6 (cars passing a spot) and Exercise 13.2 Q2 (lifetimes of components).
