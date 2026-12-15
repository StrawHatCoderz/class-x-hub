---
title: "Assumed mean & step-deviation methods"
linkTitle: "Shortcut methods"
navTitle: "Shortcut methods"
crumb: "Shortcut methods"
weight: 20
date: 2026-12-13T11:00:00+05:30
eyebrow: "Ch 13 · Statistics"
lead: "Two ways to get the same mean with smaller numbers."
toc: true
---

## T2 · Shortcut methods for the mean

Textbook: section 13.2, Examples 2 and 3.
{.source-line}

### Concept

The direct method can mean big multiplications. These two methods shrink the numbers first. The answer is the same.

#### 1. Assumed mean and deviation

Pick one class mark near the middle. Call it **a**, the **assumed mean**. It is only a starting guess.

The **deviation** d is how far each class mark is from a.

> **d = x − a**

<figure class="diagram">
<svg viewBox="0 0 420 120" role="img" aria-labelledby="st2t">
<title id="st2t">Deviations of class marks from the assumed mean 47.5</title>
<line class="dg-arrow" x1="20" y1="60" x2="400" y2="60"/>
<circle cx="40" cy="60" r="5" fill="currentColor"/><circle cx="110" cy="60" r="5" fill="currentColor"/><circle cx="180" cy="60" r="10" fill="currentColor"/><circle cx="250" cy="60" r="5" fill="currentColor"/><circle cx="320" cy="60" r="5" fill="currentColor"/><circle cx="390" cy="60" r="5" fill="currentColor"/>
<text class="dg-label" x="40" y="90" text-anchor="middle">−30</text><text class="dg-label" x="110" y="90" text-anchor="middle">−15</text><text class="dg-label" x="180" y="90" text-anchor="middle">0</text><text class="dg-label" x="250" y="90" text-anchor="middle">15</text><text class="dg-label" x="320" y="90" text-anchor="middle">30</text><text class="dg-label" x="390" y="90" text-anchor="middle">45</text>
<text class="dg-note" x="180" y="34" text-anchor="middle">a = 47.5</text>
</svg>
<figcaption><b>Deviation.</b> Each number shows the distance from a. Left of a is negative.</figcaption>
</figure>

#### 2. Assumed mean method

> **x̄ = a + Σfd ÷ Σf**

##### Worked example (the 30 students, a = 47.5)

| x | f | d = x − 47.5 | fd |
|---|---|---|---|
| 17.5 | 2 | −30 | −60 |
| 32.5 | 3 | −15 | −45 |
| 47.5 | 7 | 0 | 0 |
| 62.5 | 6 | 15 | 90 |
| 77.5 | 6 | 30 | 180 |
| 92.5 | 6 | 45 | 270 |
| **Total** | **30** | | **435** |

x̄ = 47.5 + 435 ÷ 30 = 47.5 + 14.5 = **62**

#### 3. Step-deviation method

Here every d is a multiple of 15, the class size **h**. Divide by h to get still smaller numbers.

> **u = (x − a) ÷ h**\
> **x̄ = a + (Σfu ÷ Σf) × h**

##### Side by side

| Method | Use it when |
|---|---|
| Direct | x and f are small |
| Assumed mean | x is large |
| Step-deviation | the deviations share a common factor |

##### Worked example (textbook Example 2, a = 50, h = 10)

Percentage of female teachers in primary schools of rural areas:

| Class | f | x | u | fu |
|---|---|---|---|---|
| 15–25 | 6 | 20 | −3 | −18 |
| 25–35 | 11 | 30 | −2 | −22 |
| 35–45 | 7 | 40 | −1 | −7 |
| 45–55 | 4 | 50 | 0 | 0 |
| 55–65 | 4 | 60 | 1 | 4 |
| 65–75 | 2 | 70 | 2 | 4 |
| 75–85 | 1 | 80 | 3 | 3 |
| **Total** | **35** | | | **−36** |

x̄ = 50 + (−36 ÷ 35) × 10 = **39.71**

##### Worked example (textbook Example 3, unequal class sizes)

Wickets taken by 45 bowlers. Take a = 200 and h = 20.

| Wickets | f | x | d = x − 200 | u = d ÷ 20 | fu |
|---|---|---|---|---|---|
| 20–60 | 7 | 40 | −160 | −8 | −56 |
| 60–100 | 5 | 80 | −120 | −6 | −30 |
| 100–150 | 16 | 125 | −75 | −3.75 | −60 |
| 150–250 | 12 | 200 | 0 | 0 | 0 |
| 250–350 | 2 | 300 | 100 | 5 | 10 |
| 350–450 | 3 | 400 | 200 | 10 | 30 |
| **Total** | **45** | | | | **−106** |

x̄ = 200 + (−106 ÷ 45) × 20 = **152.89**. On average a bowler took 152.89 wickets.

{{< callout type="mistake" >}}
Do not forget to multiply by h at the end. Keep the minus signs when you add fu.
{{< /callout >}}

### Real-life examples

- **Salaries:** with amounts in thousands, deviations from a middle salary are much smaller.
- **Heights:** start from 150 cm and work only with the differences.
- **Cricket scores:** assume 250 and note how far each score is above or below.

### Practice

{{< question n="1" source="2026 paper Q26, 4 marks" >}}
Write the formula to find mean by step deviation method of a grouped data and explain the terms in it.
{{< /question >}}

{{< question n="2" source="2025 paper Q32(a), 8 marks" >}}
Find the mean for the following data (using step deviation method).

| Class | 0–10 | 10–20 | 20–30 | 30–40 | 40–50 |
|---|---|---|---|---|---|
| Frequency | 8 | 16 | 36 | 34 | 6 |
{{< /question >}}

{{< question n="3" source="Exercise 13.1 Q5" >}}
In a retail market, fruit vendors were selling mangoes kept in packing boxes. These boxes contained varying number of mangoes. The following was the distribution of mangoes according to the number of boxes.

| Number of mangoes | 50–52 | 53–55 | 56–58 | 59–61 | 62–64 |
|---|---|---|---|---|---|
| Number of boxes | 15 | 110 | 135 | 115 | 25 |

Find the mean number of mangoes kept in a packing box. Which method of finding the mean did you choose?
{{< /question >}}

{{< question n="4" source="Exercise 13.1 Q8" >}}
A class teacher has the following absentee record of 40 students of a class for the whole term. Find the mean number of days a student was absent.

| Number of days | 0–6 | 6–10 | 10–14 | 14–20 | 20–28 | 28–38 | 38–40 |
|---|---|---|---|---|---|---|---|
| Number of students | 11 | 10 | 7 | 4 | 4 | 3 | 1 |
{{< /question >}}
