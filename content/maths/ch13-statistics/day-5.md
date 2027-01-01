---
title: "Harder median problems & choosing a measure"
linkTitle: "Median problems"
navTitle: "Median problems"
crumb: "Median problems"
weight: 50
date: 2026-12-13T12:00:00+05:30
eyebrow: "Ch 13 · Statistics"
lead: "Missing frequencies, gapped classes, and which average to use."
toc: true
---

## Topic 5: Harder median problems

Textbook: section 13.4, Example 8, and Exercise 13.3 Q3 and Q4.
{.source-line}

### Concept

Think of each problem here as a normal median table with something hidden: a missing number, a gap between classes, or running totals instead of frequencies. The median formula from Topic 4 does not change. Your job is to uncover the hidden part, turn the table into a normal one (continuous classes, clear frequencies, a cf column), and then use the formula.

#### 1. Missing frequencies

Sometimes two frequencies, x and y, are missing, but the total n and the median are given. Two unknowns need two equations.

1. The frequencies add up to n. This gives the first equation.
2. The given median tells you which class is the median class. Put it in the median formula for the second equation.

##### Worked example

The median is 25 and the total frequency is 50. Find x and y.

| Class | 0–10 | 10–20 | 20–30 | 30–40 | 40–50 |
|---|---|---|---|---|---|
| f | 4 | x | 14 | y | 6 |

1. Total: 4 + x + 14 + y + 6 = 50, so x + y = 26.
2. n/2 = 25. The median is 25, so it lies in the class 20–30 (the cf before this class is 4 + x, and the cf after it reaches 25 or more).
3. l = 20, f = 14, h = 10, cf = 4 + x.
4. 25 = 20 + [(25 − 4 − x) ÷ 14] × 10, so 5 = (21 − x) × 10/14, which gives 7 = 21 − x.
5. **x = 14**, and then **y = 26 − 14 = 12**.

Check: cf = 4, 18, 32, ... The class 20–30 is the first with cf of 25 or more, as assumed.

#### 2. Classes with gaps

Classes like 1–10, 11–20 have a gap of 1 between them. The formula needs **continuous** classes. With classes 118–126 and 127–135, a length of 126.5 mm belongs to neither class. So the formula cannot tell where one class ends and the next begins. Take half the gap (0.5) off each lower limit and add it to each upper limit.

<figure class="diagram">
<svg viewBox="0 0 420 150" role="img" aria-labelledby="st5t">
<title id="st5t">Closing the gap between two classes at 126.5</title>
<rect class="dg-panel" x="40" y="20" width="150" height="34"/><rect class="dg-panel" x="230" y="20" width="150" height="34"/>
<text class="dg-label" x="115" y="42" text-anchor="middle">118–126</text><text class="dg-label" x="305" y="42" text-anchor="middle">127–135</text>
<rect class="dg-badge" x="40" y="90" width="170" height="34"/><rect class="dg-badge" x="210" y="90" width="170" height="34"/>
<text class="dg-label" x="125" y="112" text-anchor="middle">117.5–126.5</text><text class="dg-label" x="295" y="112" text-anchor="middle">126.5–135.5</text>
<text class="dg-note" x="210" y="76" text-anchor="middle">gap closed</text>
</svg>
<figcaption><b>Continuous classes.</b> Each class now ends where the next begins.</figcaption>
</figure>

##### Worked example

Marks of 30 students.

| Marks | 1–10 | 11–20 | 21–30 | 31–40 |
|---|---|---|---|---|
| Students | 3 | 9 | 12 | 6 |

1. Gap = 11 − 10 = 1, so half the gap is 0.5. The classes become 0.5–10.5, 10.5–20.5, 20.5–30.5, 30.5–40.5.
2. cf = 3, 12, 24, 30. n/2 = 15, so the median class is 20.5–30.5.
3. l = 20.5, cf = 12, f = 12, h = 10.
4. Median = 20.5 + [(15 − 12) ÷ 12] × 10 = **23**

The class size h is 10 (30.5 − 20.5), not 9. Always recompute h after closing the gaps.

#### 3. "Below" tables with a starting value

A "below" table is a cumulative table. Subtract neighbours to get each frequency. If the question says the data **starts** at some value, the first class starts there, not at 0.

##### Worked example

A club has 60 members, and members must be at least 10 years old. Below 15: 6, below 20: 18, below 25: 40, below 30: 54, below 35: 60.

| Age | 10–15 | 15–20 | 20–25 | 25–30 | 30–35 |
|---|---|---|---|---|---|
| Members | 6 | 12 | 22 | 14 | 6 |

1. n/2 = 30. cf = 6, 18, 40, ... so the median class is 20–25.
2. l = 20, cf = 18, f = 22, h = 5.
3. Median = 20 + [(30 − 18) ÷ 22] × 5 = **22.73 years**

{{< callout type="tip" title="Steps for any harder median problem" >}}
1. Make the classes continuous (close gaps).
2. Get each frequency and the cf column.
3. Find n/2 and the median class.
4. Write l, cf, f, h, then use the formula.
{{< /callout >}}

### Real-life examples

- **Lost data:** a survey sheet has two entries smudged, but the total (50) and median (25) are known. The two equations give the missing numbers, as in the worked example.
- **Lengths rounded to the nearest millimetre:** 118–126, 127–135 and so on leave gaps. The true class boundaries are 117.5–126.5, 126.5–135.5.
- **Exam marks in whole numbers:** 1–10, 11–20, 21–30 and 31–40 leave gaps of 1, so the median of 30 students is found on 20.5–30.5, and comes out as 23 marks.
- **A club with an entry age:** a club for age 10 and above reports "below 15: 6 members, below 20: 18". Its first class starts at 10, and the median age is 22.73 years.

### Practice

{{< question n="1" source="Textbook Example 8" >}}
The median of the following data is 525. Find the values of x and y, if the total frequency is 100.

| Class intervals | Frequency |
|---|---|
| 0–100 | 2 |
| 100–200 | 5 |
| 200–300 | x |
| 300–400 | 12 |
| 400–500 | 17 |
| 500–600 | 20 |
| 600–700 | y |
| 700–800 | 9 |
| 800–900 | 7 |
| 900–1000 | 4 |
{{< /question >}}

{{< question n="2" source="Exercise 13.3 Q3" >}}
A life insurance agent found the following data for distribution of ages of 100 policy holders. Calculate the median age, if policies are given only to persons having age 18 years onwards but less than 60 year.

| Age (in years) | Below 20 | Below 25 | Below 30 | Below 35 | Below 40 | Below 45 | Below 50 | Below 55 | Below 60 |
|---|---|---|---|---|---|---|---|---|---|
| Number of policy holders | 2 | 6 | 24 | 45 | 78 | 89 | 92 | 98 | 100 |
{{< /question >}}

{{< question n="3" source="Exercise 13.3 Q4" >}}
The lengths of 40 leaves of a plant are measured correct to the nearest millimetre, and the data obtained is represented in the following table:

| Length (in mm) | 118–126 | 127–135 | 136–144 | 145–153 | 154–162 | 163–171 | 172–180 |
|---|---|---|---|---|---|---|---|
| Number of leaves | 3 | 5 | 9 | 12 | 5 | 4 | 2 |

Find the median length of the leaves.
{{< /question >}}

## Topic 6: Choosing a measure

Textbook: end of section 13.4, and Exercise 13.3 Q1.
{.source-line}

### Concept

Mean, median and mode are all **measures of central tendency**: one number that stands for the whole data. They often give different numbers, so you need to know which one to quote.

#### 1. Which one to use

| Measure | Best when | Weakness or note |
|---|---|---|
| Mean | every value should count, or you compare groups | very large or small values pull it |
| Median | you want a typical value and there are extremes | ignores how far the extremes are |
| Mode | you want the most popular item | some data has more than one |

Three small cases:

- **Salaries:** ₹18,000, 19,000, 20,000, 21,000 and 5,00,000. The mean is ₹1,15,600, which nobody earns. The median, ₹20,000, is the typical salary. Use the **median**.
- **Shoe sizes sold:** 6, 7, 7, 8, 8, 8, 9. The shop wants to know what to stock most. Use the **mode**, size 8.
- **Marks of two classes:** to compare the two classes fairly, every student's mark should count. Use the **mean**.

#### 2. The link between the three

> **3 Median = Mode + 2 Mean**

This is an **empirical** relationship: it comes from observing data, so it holds only approximately. With any two you can estimate the third.

##### Worked examples

- Mean 30 and median 28. Mode = 3 × 28 − 2 × 30 = 84 − 60 = **24**.
- Mode 16 and median 20. Then 2 × Mean = 3 × 20 − 16 = 44, so Mean = **22**.
- Mean = median = 30 gives Mode = 90 − 60 = 30. When all three match, the data is balanced on both sides.

### Real-life examples

- **Comparing schools:** the mean marks of two schools. Every student counts.
- **Typical wage:** the median. A few very high salaries do not move it.
- **Most demanded item:** the mode, such as the most sold shoe size or the most common bus arrival time.
- **Estimating the missing one:** a survey gives a mean of 30 and a median of 28, but nobody worked out the mode. The relationship gives about 24.

### Practice

{{< question n="1" source="Exercise 13.3 Q1" >}}
The following frequency distribution gives the monthly consumption of electricity of 68 consumers of a locality. Find the median, mean and mode of the data and compare them.

| Monthly consumption (in units) | 65–85 | 85–105 | 105–125 | 125–145 | 145–165 | 165–185 | 185–205 |
|---|---|---|---|---|---|---|---|
| Number of consumers | 4 | 5 | 13 | 20 | 14 | 8 | 4 |
{{< /question >}}
