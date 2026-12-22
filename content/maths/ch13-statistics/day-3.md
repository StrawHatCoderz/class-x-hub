---
title: "Mode of grouped data"
linkTitle: "Mode"
navTitle: "Mode"
crumb: "Mode"
weight: 30
date: 2026-12-13T11:00:00+05:30
eyebrow: "Ch 13 · Statistics"
lead: "Find the value that occurs most often, even when the data is grouped."
toc: true
---

## T3 · Mode

Textbook: section 13.3, Examples 4, 5 and 6, and Exercise 13.2.
{.source-line}

### Concept

The **mode** is the value that occurs most often.

#### 1. Mode of a plain list

Marks out of 10 for 9 students: 6, 7, 5, 7, 8, 7, 9, 5, 6.

Make a frequency table first:

| Marks | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|
| Students | 2 | 2 | 3 | 1 | 1 |

The highest frequency is 3, and it belongs to 7 marks. So the mode is **7**: more students scored 7 than any other mark.

Some data has more than one mode. This chapter uses only data with one mode.

#### 2. Modal class

In grouped data we cannot see single values. We can only see which class has the highest frequency. That class is the **modal class**. The mode lies inside it.

#### 3. The mode formula

> **Mode = l + [(f₁ − f₀) ÷ (2f₁ − f₀ − f₂)] × h**

| Letter | Meaning |
|---|---|
| l | lower limit of the modal class |
| h | class size (all classes equal) |
| f₁ | frequency of the modal class |
| f₀ | frequency of the class **before** it |
| f₂ | frequency of the class **after** it |

<figure class="diagram">
<svg viewBox="0 0 420 200" role="img" aria-labelledby="st3t">
<title id="st3t">Three bars: the class before, the modal class and the class after</title>
<rect class="dg-panel" x="90" y="100" width="80" height="60"/>
<rect class="dg-badge" x="170" y="40" width="80" height="120"/>
<rect class="dg-panel" x="250" y="80" width="80" height="80"/>
<text class="dg-label" x="130" y="92" text-anchor="middle">f₀</text>
<text class="dg-label" x="210" y="32" text-anchor="middle">f₁</text>
<text class="dg-label" x="290" y="72" text-anchor="middle">f₂</text>
<text class="dg-note" x="210" y="182" text-anchor="middle">modal class (tallest bar)</text>
<text class="dg-note" x="170" y="182" text-anchor="end">l</text>
</svg>
<figcaption><b>Neighbours.</b> The mode leans towards the taller neighbour.</figcaption>
</figure>

##### Worked example

A phone company noted the daily data used by 50 customers.

| Data used (MB) | 0–100 | 100–200 | 200–300 | 300–400 | 400–500 |
|---|---|---|---|---|---|
| Customers | 5 | 11 | 20 | 9 | 5 |

1. Highest frequency is 20, so the modal class is 200–300.
2. l = 200, h = 100, f₁ = 20, f₀ = 11, f₂ = 9.
3. Mode = 200 + [(20 − 11) ÷ (40 − 11 − 9)] × 100 = 200 + 9/20 × 100 = **245 MB**

{{< callout type="tip" title="Good to know: where does the mode sit inside the modal class?" >}}

The formula can be written in a simpler way. Let

- **d₁ = f₁ − f₀**: how much taller the modal class is than the class **before** it.
- **d₂ = f₁ − f₂**: how much taller the modal class is than the class **after** it.

Then 2f₁ − f₀ − f₂ = d₁ + d₂, so

> **Mode = l + [d₁ ÷ (d₁ + d₂)] × h**

Read it as a share of the class. The class is h wide. The mode sits d₁ ÷ (d₁ + d₂) of the way up from the lower limit. The mode is pulled towards the side where the **neighbouring class is taller**, because that neighbour holds more of the crowd.

| Neighbours | What it means | Where the mode sits |
|---|---|---|
| f₀ = f₂ | both neighbours are equally tall, so d₁ = d₂ | exactly in the middle: l + h/2 |
| f₀ > f₂ | the class **before** is taller, so d₁ is smaller | in the lower half, nearer l |
| f₂ > f₀ | the class **after** is taller, so d₂ is smaller | in the upper half, nearer l + h |
| f₀ = 0 or very small | d₁ is large | close to the upper limit |

Check with the examples above:

- Shop bills: f₀ = 14 is taller than f₂ = 10. d₁ = 11 and d₂ = 15, so the share is 11/26 (less than half) and the mode ₹484.6 is in the lower half of 400–600.
- Travel time: f₂ = 12 is taller than f₀ = 8. d₁ = 12 and d₂ = 8, so the share is 12/20 (more than half) and the mode 16 is in the upper half of 10–20.

Three more facts follow from this:

1. **The mode always stays inside the modal class.** d₁ ÷ (d₁ + d₂) is between 0 and 1, so the answer is between l and l + h. If your answer falls outside the class, recheck f₀ and f₂.
2. **The class size h only stretches the answer.** The share stays the same, and a wider class gives a wider spread. This is why you multiply by h at the end.
3. **A taller modal class does not by itself move the mode.** Only the **gaps** to the neighbours (d₁ and d₂) matter. Adding the same number to f₀, f₁ and f₂ leaves d₁ and d₂ unchanged, so it leaves the mode unchanged.
{{< /callout >}}

#### 4. Reading mode and mean together

Ten workers earn ₹12,000 (five of them), ₹15,000 (two), ₹18,000, ₹20,000 and ₹60,000.

The mode is ₹12,000. The mean is ₹18,800. So **most** workers earn ₹12,000, while the **average** worker earns ₹18,800, pulled up by one big salary. The mode can be less than, equal to or more than the mean. Use the mean when you want the average of everyone, and the mode when you want what most people have.

{{< callout type="mistake" >}}
f₀, f₁ and f₂ are frequencies, not class limits. Write all five values before you substitute.
{{< /callout >}}

### Real-life examples

- **Shoe shop (mode of a plain list):** a shop sold 40 pairs in one week: size 6 sold 5, size 7 sold 9, size 8 sold 14, size 9 sold 8, size 10 sold 4. The mode is size 8, so the owner orders the most pairs of size 8. The mean size (about 7.9) is no use here, because nobody sells a size 7.9 shoe.
- **Colours and brands:** a showroom sells cars in white, red, black and blue. Only the mode ("white sells most") makes sense, because you cannot add colours and divide.
- **Shop bills (grouped data):** the shopkeeper sorted 60 bills.

  | Bill (₹) | 0–200 | 200–400 | 400–600 | 600–800 | 800–1000 |
  |---|---|---|---|---|---|
  | Bills | 6 | 14 | 25 | 10 | 5 |

  The highest frequency is 25, so the modal class is 400–600. Mode = 400 + [(25 − 14) ÷ (50 − 14 − 10)] × 200 = 400 + 11/26 × 200 = **₹484.6**. Most customers spend about ₹485, so that is the amount to plan offers around.
- **School travel time (grouped data):** a school asked 46 students how long they take to reach school.

  | Minutes | 0–10 | 10–20 | 20–30 | 30–40 |
  |---|---|---|---|---|
  | Students | 8 | 20 | 12 | 6 |

  The modal class is 10–20. Mode = 10 + [(20 − 8) ÷ (40 − 8 − 12)] × 10 = 10 + 12/20 × 10 = **16 minutes**. The bus timetable should suit the 16-minute traveller, not the rare 40-minute one.
- **Traffic and TV:** the vehicle seen most at a signal, or the programme most people watch, is the mode.

### Practice

{{< question n="1" source="Textbook Example 4" >}}
The wickets taken by a bowler in 10 cricket matches are as follows:

| 2 | 6 | 4 | 5 | 0 | 2 | 1 | 3 | 2 | 3 |
|---|---|---|---|---|---|---|---|---|---|

Find the mode of the data.
{{< /question >}}

{{< question n="2" source="Textbook Example 5 · also 2023 paper Q28" >}}
A survey conducted on 20 households in a locality by a group of students resulted in the following frequency table for the number of family members in a household:

| Family size | 1–3 | 3–5 | 5–7 | 7–9 | 9–11 |
|---|---|---|---|---|---|
| Number of families | 7 | 8 | 2 | 2 | 1 |

Find the mode of this data.
{{< /question >}}

{{< question n="3" source="Textbook Example 6" >}}
The marks distribution of 30 students in a mathematics examination is given below. Find the mode of this data. Also compare and interpret the mode and the mean.

| Marks | 10–25 | 25–40 | 40–55 | 55–70 | 70–85 | 85–100 |
|---|---|---|---|---|---|---|
| Number of students | 2 | 3 | 7 | 6 | 6 | 6 |
{{< /question >}}

{{< question n="4" source="Exercise 13.2 Q1" >}}
The following table shows the ages of the patients admitted in a hospital during a year:

| Age (in years) | 5–15 | 15–25 | 25–35 | 35–45 | 45–55 | 55–65 |
|---|---|---|---|---|---|---|
| No. of patients | 6 | 11 | 21 | 23 | 14 | 5 |

Find the mode and the mean of the data given above. Compare and interpret the two measures of central tendency.
{{< /question >}}

{{< question n="5" source="Exercise 13.2 Q2" >}}
The following data gives the information on the observed lifetimes (in hours) of 225 electrical components:

| Lifetimes (in hours) | 0–20 | 20–40 | 40–60 | 60–80 | 80–100 | 100–120 |
|---|---|---|---|---|---|---|
| Frequency | 10 | 35 | 52 | 61 | 38 | 29 |

Determine the modal lifetimes of the components.
{{< /question >}}

{{< question n="6" source="Exercise 13.2 Q3" >}}
The following data gives the distribution of total monthly household expenditure of 200 families of a village. Find the modal monthly expenditure of the families. Also, find the mean monthly expenditure:

| Expenditure (in ₹) | Number of families |
|---|---|
| 1000–1500 | 24 |
| 1500–2000 | 40 |
| 2000–2500 | 33 |
| 2500–3000 | 28 |
| 3000–3500 | 30 |
| 3500–4000 | 22 |
| 4000–4500 | 16 |
| 4500–5000 | 7 |
{{< /question >}}

{{< question n="7" source="Exercise 13.2 Q4" >}}
The following distribution gives the state-wise teacher-student ratio in higher secondary schools of India. Find the mode and mean of this data. Interpret the two measures.

| Number of students per teacher | Number of states / U.T. |
|---|---|
| 15–20 | 3 |
| 20–25 | 8 |
| 25–30 | 9 |
| 30–35 | 10 |
| 35–40 | 3 |
| 40–45 | 0 |
| 45–50 | 0 |
| 50–55 | 2 |
{{< /question >}}

{{< question n="8" source="Exercise 13.2 Q5" >}}
The given distribution shows the number of runs scored by some top batsmen of the world in one-day international cricket matches.

| Runs scored | Number of batsmen |
|---|---|
| 3000–4000 | 4 |
| 4000–5000 | 18 |
| 5000–6000 | 9 |
| 6000–7000 | 7 |
| 7000–8000 | 6 |
| 8000–9000 | 3 |
| 9000–10000 | 1 |
| 10000–11000 | 1 |

Find the mode of the data.
{{< /question >}}

{{< question n="9" source="Exercise 13.2 Q6" >}}
A student noted the number of cars passing through a spot on a road for 100 periods each of 3 minutes and summarised it in the table given below. Find the mode of the data:

| No. of cars | 0–10 | 10–20 | 20–30 | 30–40 | 40–50 | 50–60 | 60–70 | 70–80 |
|---|---|---|---|---|---|---|---|---|
| Frequency | 7 | 14 | 13 | 12 | 20 | 11 | 15 | 8 |
{{< /question >}}
