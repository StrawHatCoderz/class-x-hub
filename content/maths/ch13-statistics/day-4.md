---
title: "Median of grouped data"
linkTitle: "Median"
navTitle: "Median"
crumb: "Median"
weight: 40
date: 2026-12-13T11:30:00+05:30
eyebrow: "Ch 13 · Statistics"
lead: "Find the middle value using cumulative frequency."
toc: true
---

## T4 · Median

Textbook: section 13.4, Example 7, and Exercise 13.3 Q5 to Q7.
{.source-line}

### Concept

The **median** is the middle value. Half the data is below it and half is above it. Imagine the whole class standing in a queue, from the shortest to the tallest. The median is the height of the student standing in the middle.

#### 1. Median of a plain list

First arrange the values from smallest to largest. Let n be the number of values.

- **n odd:** the median is the (n + 1)/2 th value. In 3, 5, 9 it is 5.
- **n even:** it is the average of the n/2 th and the (n/2 + 1) th values. In 3, 5, 9, 11 it is 7.

For grouped data we cannot list the values, so we find which class the middle student stands in. For that we need a running total.

#### 2. Cumulative frequency

The **cumulative frequency** (cf) is a running total. Add each class's frequency to all the ones before it. The cf of a class tells you how many students stand in the queue **up to the end of that class**.

| Class | f | Cumulative frequency |
|---|---|---|
| 0–10 | 4 | 4 |
| 10–20 | 6 | 4 + 6 = 10 |
| 20–30 | 5 | 10 + 5 = 15 |

<figure class="diagram">
<svg viewBox="0 0 420 180" role="img" aria-labelledby="st4t">
<title id="st4t">Cumulative frequency grows like steps: 4, 10, 15</title>
<rect class="dg-panel" x="60" y="120" width="100" height="32"/>
<rect class="dg-panel" x="160" y="72" width="100" height="80"/>
<rect class="dg-panel" x="260" y="32" width="100" height="120"/>
<text class="dg-label" x="110" y="112" text-anchor="middle">4</text>
<text class="dg-label" x="210" y="64" text-anchor="middle">10</text>
<text class="dg-label" x="310" y="24" text-anchor="middle">15</text>
<text class="dg-note" x="110" y="170" text-anchor="middle">0–10</text><text class="dg-note" x="210" y="170" text-anchor="middle">10–20</text><text class="dg-note" x="310" y="170" text-anchor="middle">20–30</text>
</svg>
<figcaption><b>Running total.</b> The last step always equals n.</figcaption>
</figure>

#### 3. Median class

Work out n/2. This is the position of the middle student. The **median class** is the first class whose cumulative frequency reaches n/2 or more.

#### 4. The median formula

> **Median = l + [(n/2 − cf) ÷ f] × h**

| Letter | Meaning |
|---|---|
| l | lower limit of the median class |
| n | total of all frequencies |
| cf | cumulative frequency of the class **before** the median class |
| f | frequency of the median class |
| h | class size (all classes equal) |

The idea: the median class starts at l, and the middle student is (n/2 − cf) students into it. The class has f students spread over h, so each student takes up h ÷ f. Multiply, and you get how far past l the median is.

##### Worked example

The waiting time (in minutes) of 40 patients at a clinic.

| Time | 0–10 | 10–20 | 20–30 | 30–40 | 40–50 |
|---|---|---|---|---|---|
| Patients | 4 | 8 | 12 | 10 | 6 |

1. Cumulative frequencies: 4, 12, 24, 34, 40. So n = 40 and n/2 = 20.
2. The first cf that reaches 20 or more is 24, so the median class is 20–30.
3. l = 20, cf = 12 (the class before), f = 12, h = 10.
4. Median = 20 + [(20 − 12) ÷ 12] × 10 = 20 + 80/12 = **26.67 minutes**

So half the patients wait less than about 26.67 minutes.

#### 5. "Less than" tables

Sometimes the table already gives running totals, like "less than 10: 6, less than 20: 15, less than 30: 27". These numbers are **cumulative frequencies**, and the numbers 10, 20, 30 are the **upper limits** of the classes. To get each class's frequency, subtract neighbours.

| Class | Cumulative (given) | Frequency |
|---|---|---|
| Below 10 | 6 | 6 |
| 10–20 | 15 | 15 − 6 = 9 |
| 20–30 | 27 | 27 − 15 = 12 |

Once you have the frequencies and the cf column, use the median formula as usual.

{{< callout type="mistake" >}}
cf is the running total **before** the median class. f is the frequency **of** the median class. Do not swap them. Also, never use the cf of the median class itself.
{{< /callout >}}

{{< callout type="tip" title="Quick check" >}}
The median must lie inside the median class. If your answer is outside it, you have probably used the wrong cf.
{{< /callout >}}

### Real-life examples

- **Wages (plain list, even n):** ten workers earn ₹12,000 (five of them), ₹15,000 (two), ₹18,000, ₹20,000 and ₹60,000. The 5th and 6th values are 12,000 and 15,000, so the median is ₹13,500. The mean is ₹18,800, pulled up by one big salary. The median is not.
- **Race times (plain list, odd n):** five runners finish in 12, 14, 15, 19 and 40 minutes. The median is the 3rd, **15 minutes**. The mean is 20, dragged up by the slow runner.
- **House prices (grouped):** 50 houses in a town.

  | Price (₹ lakh) | 10–20 | 20–30 | 30–40 | 40–50 | 50–60 |
  |---|---|---|---|---|---|
  | Houses | 6 | 14 | 18 | 8 | 4 |

  cf: 6, 20, 38, 46, 50. n/2 = 25, so the median class is 30–40. Median = 30 + [(25 − 20) ÷ 18] × 10 = **₹32.78 lakh**. Half the houses cost less than about ₹32.78 lakh.
- **Test marks ("less than" table):** less than 20: 4, less than 40: 14, less than 60: 34, less than 80: 46, less than 100: 50. The frequencies are 4, 10, 20, 12, 4. n/2 = 25, and the median class is 40–60. Median = 40 + [(25 − 14) ÷ 20] × 20 = **51 marks**. Half the students scored below 51.

### Practice

{{< question n="1" source="Textbook Example 7" >}}
A survey regarding the heights (in cm) of 51 girls of Class X of a school was conducted and the following data was obtained:

| Height (in cm) | Number of girls |
|---|---|
| Less than 140 | 4 |
| Less than 145 | 11 |
| Less than 150 | 29 |
| Less than 155 | 40 |
| Less than 160 | 46 |
| Less than 165 | 51 |

Find the median height.
{{< /question >}}

{{< question n="2" source="2025 paper Q22, 4 marks · also 2024 paper Q28" >}}
Write the formula to find the median of a grouped data and explain the terms involved in it.
{{< /question >}}

{{< question n="3" source="Exercise 13.3 Q5" >}}
The following table gives the distribution of the life time of 400 neon lamps:

| Life time (in hours) | 1500–2000 | 2000–2500 | 2500–3000 | 3000–3500 | 3500–4000 | 4000–4500 | 4500–5000 |
|---|---|---|---|---|---|---|---|
| Number of lamps | 14 | 56 | 60 | 86 | 74 | 62 | 48 |

Find the median life time of a lamp.
{{< /question >}}

{{< question n="4" source="Exercise 13.3 Q6" >}}
100 surnames were randomly picked up from a local telephone directory and the frequency distribution of the number of letters in the English alphabets in the surnames was obtained as follows:

| Number of letters | 1–4 | 4–7 | 7–10 | 10–13 | 13–16 | 16–19 |
|---|---|---|---|---|---|---|
| Number of surnames | 6 | 30 | 40 | 16 | 4 | 4 |

Determine the median number of letters in the surnames. Find the mean number of letters in the surnames? Also, find the modal size of the surnames.
{{< /question >}}

{{< question n="5" source="2026 paper Q32(a), 8 marks · also 2023 paper Q31(a) · Exercise 13.3 Q7" >}}
The distribution below gives the weights of 30 students of a class. Find the median weight of the students using the cumulative frequencies.

| Weight (in kg) | 40–45 | 45–50 | 50–55 | 55–60 | 60–65 | 65–70 | 70–75 |
|---|---|---|---|---|---|---|---|
| No. of students | 2 | 3 | 8 | 6 | 6 | 3 | 2 |
{{< /question >}}
