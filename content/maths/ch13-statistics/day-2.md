---
title: "Assumed mean & step-deviation methods"
linkTitle: "Shortcut methods"
navTitle: "Shortcut methods"
crumb: "Shortcut methods"
weight: 20
date: 2026-12-13T11:00:00+05:30
eyebrow: "Ch 13 · Statistics"
lead: "Guess the mean first, then correct the guess. Same answer, smaller numbers."
toc: true
---

## Topic 2: Shortcut methods for the mean

Textbook: section 13.2, the assumed mean and step-deviation parts.
{.source-line}

### Concept

In the direct method you multiply f by class marks like 62.5 or 92.5. With bigger tables these products get large and mistakes creep in.

The fix is a **guess and correct** idea. Instead of building the mean from nothing, guess a mean first. Then measure how far off the guess is, and correct it.

Three friends have ₹48, ₹50 and ₹55. Guess that the mean is ₹50.

- The gaps from the guess are −2, 0 and +5.
- Their average gap is (−2 + 0 + 5) ÷ 3 = +1.
- So the mean is the guess plus the average gap: 50 + 1 = **51**.

Check by the usual way: (48 + 50 + 55) ÷ 3 = 51. It matches. Everything below is this idea with frequencies added.

This lesson reuses the 30 students from lesson 1, so you can compare with the direct method. There the answer was 62.

| Class | 10–25 | 25–40 | 40–55 | 55–70 | 70–85 | 85–100 |
|---|---|---|---|---|---|---|
| Class mark | 17.5 | 32.5 | 47.5 | 62.5 | 77.5 | 92.5 |
| Students (f) | 2 | 3 | 7 | 6 | 6 | 6 |

#### 1. Assumed mean (a)

The **assumed mean**, written **a**, is your guess for the mean. It is only a starting point, so it does not have to be right.

**Where does a come from?** You pick one of the class marks in the table. Choose one near the middle, because then the gaps are small. Here we pick **47.5**, the class mark of 40–55, which also has the most students.

**Why a class mark?** Any number would give the same final answer. A class mark just keeps the gaps tidy.

<figure class="diagram">
<svg viewBox="0 0 420 110" role="img" aria-labelledby="st2a">
<title id="st2a">Six class marks on a line, with 47.5 picked as the assumed mean</title>
<line class="dg-arrow" x1="20" y1="60" x2="400" y2="60"/>
<circle cx="40" cy="60" r="5" fill="currentColor"/><circle cx="110" cy="60" r="5" fill="currentColor"/><circle cx="180" cy="60" r="10" fill="currentColor"/><circle cx="250" cy="60" r="5" fill="currentColor"/><circle cx="320" cy="60" r="5" fill="currentColor"/><circle cx="390" cy="60" r="5" fill="currentColor"/>
<text class="dg-label" x="40" y="90" text-anchor="middle">17.5</text><text class="dg-label" x="110" y="90" text-anchor="middle">32.5</text><text class="dg-label" x="180" y="90" text-anchor="middle">47.5</text><text class="dg-label" x="250" y="90" text-anchor="middle">62.5</text><text class="dg-label" x="320" y="90" text-anchor="middle">77.5</text><text class="dg-label" x="390" y="90" text-anchor="middle">92.5</text>
<text class="dg-note" x="180" y="34" text-anchor="middle">a = 47.5, our guess</text>
</svg>
<figcaption><b>Assumed mean.</b> One of the class marks, picked near the middle.</figcaption>
</figure>

#### 2. Deviation (d)

The **deviation** d of a class mark is its gap from the guess: how far above or below a it sits.

> **d = x − a**

This is not a new rule from somewhere else. It is plain subtraction: the class mark minus the guess. A minus sign means the class mark is **below** the guess.

For the class mark 17.5: d = 17.5 − 47.5 = **−30**. For 92.5: d = 92.5 − 47.5 = **+45**.

<figure class="diagram">
<svg viewBox="0 0 420 130" role="img" aria-labelledby="st2d">
<title id="st2d">Each class mark with its gap d from 47.5 written below it</title>
<line class="dg-arrow" x1="20" y1="60" x2="400" y2="60"/>
<circle cx="40" cy="60" r="5" fill="currentColor"/><circle cx="110" cy="60" r="5" fill="currentColor"/><circle cx="180" cy="60" r="10" fill="currentColor"/><circle cx="250" cy="60" r="5" fill="currentColor"/><circle cx="320" cy="60" r="5" fill="currentColor"/><circle cx="390" cy="60" r="5" fill="currentColor"/>
<text class="dg-note" x="40" y="40" text-anchor="middle">17.5</text><text class="dg-note" x="110" y="40" text-anchor="middle">32.5</text><text class="dg-note" x="180" y="34" text-anchor="middle">47.5 = a</text><text class="dg-note" x="250" y="40" text-anchor="middle">62.5</text><text class="dg-note" x="320" y="40" text-anchor="middle">77.5</text><text class="dg-note" x="390" y="40" text-anchor="middle">92.5</text>
<text class="dg-label" x="40" y="95" text-anchor="middle">−30</text><text class="dg-label" x="110" y="95" text-anchor="middle">−15</text><text class="dg-label" x="180" y="95" text-anchor="middle">0</text><text class="dg-label" x="250" y="95" text-anchor="middle">15</text><text class="dg-label" x="320" y="95" text-anchor="middle">30</text><text class="dg-label" x="390" y="95" text-anchor="middle">45</text>
<text class="dg-note" x="210" y="122" text-anchor="middle">top: class mark x · bottom: gap d</text>
</svg>
<figcaption><b>Deviation.</b> The number under each point is its distance from a. Left of a is negative.</figcaption>
</figure>

#### 3. The assumed mean method

> **Mean x̄ = a + Σfd ÷ Σf**

Here is what each part means.

| Part | Meaning |
|---|---|
| a | the assumed mean (our guess) |
| d | the gap of a class mark from a, d = x − a |
| f | the frequency of that class |
| f × d | the frequency times the gap |
| Σfd | all the f × d values added up |
| Σf | the total number of observations |
| Σfd ÷ Σf | the **average gap** of all the observations |

Read it like the three friends: **mean = guess + average gap**.

**Why does it work?** Every class mark is the guess plus its gap, so x = a + d. So the average of the x values is a plus the average of the d values.

##### How the direct and assumed mean methods differ

| | Direct method | Assumed mean method |
|---|---|---|
| You multiply f by | the class mark x | the gap d |
| Size of the numbers | big (up to 555 here) | small (up to 270 here) |
| Last step | divide Σfx by Σf | divide Σfd by Σf, then add a |
| Answer | 62 | 62 |

##### Worked example (the 30 students, a = 47.5)

1. Write the class marks x and the frequencies f from the table above.
2. Work out d = x − 47.5 for each row.
3. Multiply f × d for each row, then add them up.
4. Put the totals in the formula.

| Class | Class mark (x) | Frequency (f) | Gap (d) | f × d |
|---|---|---|---|---|
| 10–25 | 17.5 | 2 | −30 | −60 |
| 25–40 | 32.5 | 3 | −15 | −45 |
| 40–55 | 47.5 | 7 | 0 | 0 |
| 55–70 | 62.5 | 6 | 15 | 90 |
| 70–85 | 77.5 | 6 | 30 | 180 |
| 85–100 | 92.5 | 6 | 45 | 270 |
| **Total** | | **30** | | **435** |

The average gap is 435 ÷ 30 = 14.5. So Mean = 47.5 + 14.5 = **62**. It is the same as the direct method.

#### 4. The step-deviation method

Look at the gaps again: −30, −15, 0, 15, 30, 45. Every one of them is a multiple of 15. That is no accident, because 15 is the **class size**, the width of each class (25 − 10 = 15). We call the class size **h**.

So instead of saying "30 below the guess", we can say "2 **steps** below the guess", where one step is 15. The number of steps is **u**.

> **u = (x − a) ÷ h**, which is the same as d ÷ h

Think of money in ₹500 notes. For ₹3,500 you say "7 notes", not "3,500 rupees". The numbers become tiny, and you only convert back at the end.

<figure class="diagram">
<svg viewBox="0 0 420 130" role="img" aria-labelledby="st2u">
<title id="st2u">Class marks spaced one step of 15 apart, with the number of steps u from 47.5 below each</title>
<line class="dg-arrow" x1="20" y1="60" x2="400" y2="60"/>
<circle cx="40" cy="60" r="5" fill="currentColor"/><circle cx="110" cy="60" r="5" fill="currentColor"/><circle cx="180" cy="60" r="10" fill="currentColor"/><circle cx="250" cy="60" r="5" fill="currentColor"/><circle cx="320" cy="60" r="5" fill="currentColor"/><circle cx="390" cy="60" r="5" fill="currentColor"/>
<text class="dg-note" x="75" y="46" text-anchor="middle">+15</text><text class="dg-note" x="145" y="46" text-anchor="middle">+15</text><text class="dg-note" x="215" y="46" text-anchor="middle">+15</text><text class="dg-note" x="285" y="46" text-anchor="middle">+15</text><text class="dg-note" x="355" y="46" text-anchor="middle">+15</text>
<text class="dg-label" x="40" y="95" text-anchor="middle">−2</text><text class="dg-label" x="110" y="95" text-anchor="middle">−1</text><text class="dg-label" x="180" y="95" text-anchor="middle">0</text><text class="dg-label" x="250" y="95" text-anchor="middle">1</text><text class="dg-label" x="320" y="95" text-anchor="middle">2</text><text class="dg-label" x="390" y="95" text-anchor="middle">3</text>
<text class="dg-note" x="210" y="122" text-anchor="middle">one step = h = 15 · bottom: steps u from a</text>
</svg>
<figcaption><b>Steps.</b> u counts how many steps of size h a class mark is from a.</figcaption>
</figure>

The formula is:

> **Mean x̄ = a + (Σfu ÷ Σf) × h**

| Part | Meaning |
|---|---|
| a | the assumed mean, as before |
| h | the class size: upper limit minus lower limit of any class |
| u | the number of steps from a, u = (x − a) ÷ h |
| f × u | the frequency times the steps |
| Σfu | all the f × u values added up |
| Σf | the total number of observations |
| Σfu ÷ Σf | the **average number of steps** |
| × h | turns steps back into real units |

Read it as: **mean = guess + (average steps × size of one step)**.

##### How the three methods differ

| | Direct | Assumed mean | Step-deviation |
|---|---|---|---|
| You multiply f by | x | d (gap) | u (steps) |
| Biggest product here | 555 | 270 | 18 |
| Last step | Σfx ÷ Σf | a + Σfd ÷ Σf | a + (Σfu ÷ Σf) × h |
| Use it when | numbers are small | class marks are large | the gaps share a common factor, which is h when classes are equal |

##### Worked example (the same 30 students, a = 47.5, h = 15)

| Class | Class mark (x) | Frequency (f) | Steps (u) | f × u |
|---|---|---|---|---|
| 10–25 | 17.5 | 2 | −2 | −4 |
| 25–40 | 32.5 | 3 | −1 | −3 |
| 40–55 | 47.5 | 7 | 0 | 0 |
| 55–70 | 62.5 | 6 | 1 | 6 |
| 70–85 | 77.5 | 6 | 2 | 12 |
| 85–100 | 92.5 | 6 | 3 | 18 |
| **Total** | | **30** | | **29** |

Average steps = 29 ÷ 30. Mean = 47.5 + (29 ÷ 30) × 15 = 47.5 + 14.5 = **62**. All three methods agree.

##### Worked example (textbook, new data, a = 50, h = 10)

Percentage of female teachers in primary schools of rural areas. The class mark 50 is near the middle, so a = 50.

| Class | Frequency (f) | Class mark (x) | Steps (u) | f × u |
|---|---|---|---|---|
| 15–25 | 6 | 20 | −3 | −18 |
| 25–35 | 11 | 30 | −2 | −22 |
| 35–45 | 7 | 40 | −1 | −7 |
| 45–55 | 4 | 50 | 0 | 0 |
| 55–65 | 4 | 60 | 1 | 4 |
| 65–75 | 2 | 70 | 2 | 4 |
| 75–85 | 1 | 80 | 3 | 3 |
| **Total** | **35** | | | **−36** |

Mean = 50 + (−36 ÷ 35) × 10 = 50 − 10.29 = **39.71**

{{< callout type="mistake" >}}
Two slips cost most marks. Forgetting to multiply by h at the end, and dropping the minus signs when adding f × u.
{{< /callout >}}

{{< callout type="tip" title="One condition" >}}
Step-deviation is tidy only when every class has the same size h. If the sizes differ, use the direct or assumed mean method.
{{< /callout >}}

### Real-life examples

- **Assumed mean:** a teacher guesses the class average is about 50 marks, then checks how far each student is above or below 50 and corrects the guess.
- **Assumed mean:** in cricket, assume a team scores 250 on average, then note how far each match was above or below 250.
- **Step-deviation:** count money in ₹500 notes. Say "3 notes", not "1,500 rupees".
- **Step-deviation:** heights on a staircase where each stair is 15 cm. Say "the 3rd stair", not "45 cm up".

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
