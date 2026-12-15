---
title: "Grouped data & the direct method"
linkTitle: "Direct method"
navTitle: "Direct method"
crumb: "Direct method"
weight: 10
date: 2026-12-13T11:00:00+05:30
eyebrow: "Ch 13 · Statistics"
lead: "What grouped data is, and how to find its mean."
toc: true
---

## T1 · Mean of grouped data

Textbook: sections 13.1 and 13.2, Example 1.
{.source-line}

### Concept

The **mean** is the average. Add all the values, then divide by how many there are. For 4, 6 and 11 the mean is 21 ÷ 3 = 7.

#### 1. Frequency

The **frequency** of a value is how many times it occurs. If 3 students scored 36 marks, the frequency of 36 is 3. We write a value as **x** and its frequency as **f**.

Those 3 students together add 36 × 3 = 108 marks. So each row contributes **f × x**.

#### 2. Mean with frequencies

> **Mean x̄ = Σfx ÷ Σf**

**Σ** (read "sigma") means "add them all up". Σf is the number of observations. Σfx is their total.

##### Worked example (textbook Example 1)

Marks of 30 students:

| x | 10 | 20 | 36 | 40 | 50 | 56 | 60 | 70 | 72 | 80 | 88 | 92 | 95 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| f | 1 | 1 | 3 | 4 | 3 | 2 | 4 | 4 | 1 | 1 | 2 | 3 | 1 |

1. Multiply each x by its f, then add: Σfx = 1779.
2. Add the frequencies: Σf = 30.
3. Mean = 1779 ÷ 30 = **59.3**

#### 3. Class interval and class mark

Long lists are put into groups called **class intervals**, such as 10–25. This is **grouped data**.

We no longer know each student's mark. So we let the middle of the class stand for everyone in it. This middle value is the **class mark**.

> **Class mark = (lower limit + upper limit) ÷ 2**

A value that falls on a boundary goes in the **next** class. A mark of 40 goes in 40–55, not in 25–40.

<figure class="diagram">
<svg viewBox="0 0 420 110" role="img" aria-labelledby="st1t">
<title id="st1t">The class mark is the middle of the class 10 to 25</title>
<line class="dg-arrow" x1="60" y1="60" x2="360" y2="60"/>
<circle cx="60" cy="60" r="6" fill="currentColor"/><circle cx="210" cy="60" r="9" fill="currentColor"/><circle cx="360" cy="60" r="6" fill="currentColor"/>
<text class="dg-label" x="60" y="90" text-anchor="middle">10</text>
<text class="dg-label" x="210" y="90" text-anchor="middle">17.5</text>
<text class="dg-label" x="360" y="90" text-anchor="middle">25</text>
<text class="dg-note" x="210" y="34" text-anchor="middle">class mark = (10 + 25) ÷ 2</text>
</svg>
<figcaption><b>Class mark.</b> It sits halfway between the two limits.</figcaption>
</figure>

#### 4. The direct method

Use the class mark as x, then use the same formula as before.

##### Worked example (the same 30 students, grouped)

| Class | f | Class mark x | fx |
|---|---|---|---|
| 10–25 | 2 | 17.5 | 35.0 |
| 25–40 | 3 | 32.5 | 97.5 |
| 40–55 | 7 | 47.5 | 332.5 |
| 55–70 | 6 | 62.5 | 375.0 |
| 70–85 | 6 | 77.5 | 465.0 |
| 85–100 | 6 | 92.5 | 555.0 |
| **Total** | **30** | | **1860** |

Mean = 1860 ÷ 30 = **62**

{{< callout type="tip" title="Why 62 and not 59.3?" >}}
59.3 is the exact mean. 62 is close but approximate, because we assumed every student sits at the middle of the class.
{{< /callout >}}

### Real-life examples

- **Class test:** a teacher finds the average mark from a table of mark ranges.
- **Electricity use:** a locality's average is found from ranges of units used.
- **Daily travel:** average travel time from ranges such as 0–10 and 10–20 minutes.

### Practice

{{< question n="1" source="Exercise 13.1 Q1" >}}
A survey was conducted by a group of students as a part of their environment awareness programme, in which they collected the following data regarding the number of plants in 20 houses in a locality. Find the mean number of plants per house.

| Number of plants | 0–2 | 2–4 | 4–6 | 6–8 | 8–10 | 10–12 | 12–14 |
|---|---|---|---|---|---|---|---|
| Number of houses | 1 | 2 | 1 | 5 | 6 | 2 | 3 |

Which method did you use for finding the mean, and why?
{{< /question >}}

{{< question n="2" source="Exercise 13.1 Q3" >}}
The following distribution shows the daily pocket allowance of children of a locality. The mean pocket allowance is Rs 18. Find the missing frequency f.

| Daily pocket allowance (in ₹) | 11–13 | 13–15 | 15–17 | 17–19 | 19–21 | 21–23 | 23–25 |
|---|---|---|---|---|---|---|---|
| Number of children | 7 | 6 | 9 | 13 | f | 5 | 4 |
{{< /question >}}
