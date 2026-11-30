---
title: "Elementary events, complements & bounds"
linkTitle: "Complements & bounds"
navTitle: "Complements & bounds"
crumb: "Complements & bounds"
weight: 20
date: 2026-12-01T18:00:00+05:30
publishDate: 2026-12-01T18:00:00+05:30
draft: true
eyebrow: "Ch 14 · Probability"
lead: "Three rules that answer most 1-mark questions: elementary events add up to 1, P(not E) = 1 − P(E), and every probability sits between 0 and 1."
toc: true
---

## T3 · Elementary events, and the sum of their probabilities

Textbook: Remarks after Example 2, Example 3.
{.source-line}

### Concept

**1. Elementary event.** An event that has **exactly one outcome** is an *elementary event*.
- "Getting a head" (coin) is elementary: only H.
- "Getting a 3" (die) is elementary: only 3.
- "Getting a number greater than 4" (die) is **not** elementary: it has two outcomes, 5 and 6.

**2. The sum of the probabilities of all elementary events is 1.**
- Coin: P(H) + P(T) = 1/2 + 1/2 = 1.
- Example 2 bag: P(yellow) + P(red) + P(blue) = 1/3 + 1/3 + 1/3 = 1.
- Die: P(1) + P(2) + ... + P(6) = 6 × 1/6 = 1.

Why? Something has to happen. Between them, the elementary events cover every possible outcome, so together they make up the whole: 1.

**Using it:** if an experiment has only three elementary events A, B, C, and you know P(A) and P(B), then P(C) = 1 − P(A) − P(B).

**Worked example (textbook Example 3).** A die is thrown once. (i) What is the probability of getting a number greater than 4? (ii) What is the probability of getting a number less than or equal to 4?
1. All outcomes: 1, 2, 3, 4, 5, 6. Total = 6.
2. (i) Greater than 4: {5, 6}, 2 outcomes. P = 2/6 = 1/3.
3. (ii) Less than or equal to 4: {1, 2, 3, 4}, 4 outcomes. P = 4/6 = 2/3.

These events are not elementary: they have 2 and 4 outcomes. Notice also that 1/3 + 2/3 = 1. That leads to T4.

### Real-life examples

- **Exam result:** pass or fail. The two chances must add up to 1 (100%).
- **Traffic signal:** when you arrive, it is red, yellow or green. The three chances add up to 1.

### Practice

{{< question n="1" source="Exercise 14.1 Q1 (iv)" >}}
Complete the statement: The sum of the probabilities of all the elementary events of an experiment is ____.
{{< /question >}}

{{< question n="2" source="2026 paper Q10 (1 mark)" >}}
The sum of the probabilities of all elementary events of an experiment is\
A) 1   B) 0   C) 1/3   D) 1/2
{{< /question >}}

{{< question n="3" source="Exercise 14.1 Q13" >}}
A die is thrown once. Find the probability of getting (i) a prime number; (ii) a number lying between 2 and 6; (iii) an odd number.
{{< /question >}}

{{< question n="4" source="2022 paper Q27 (4 marks)" >}}
A die is thrown once. Find the probability of getting (i) a prime number (ii) a number lying between 1 and 5.
{{< /question >}}

{{< question n="5" source="2023 paper Q20 (2 marks) and 2024 paper Q27 (4 marks), same question" >}}
A die is thrown once, find the probability of getting (i) a prime number (ii) an odd number.
{{< /question >}}

{{< callout type="tip" title="Good to know" >}}
- "Between 2 and 6" does **not** include 2 and 6. "From 2 to 6" does. Read the words carefully.
- **1 is not a prime number.** Many learners count {1, 2, 3, 5} and get 4/6, which is wrong.
{{< /callout >}}

## T4 · Complementary events: P(E) + P(not E) = 1

Textbook: Remarks after Example 3.
{.source-line}

### Concept

**1. "Not E".** For any event E, the event "not E" (written Ē) means "E does not happen". E and not E are called *complementary events*, and Ē is the *complement* of E.

From Example 3: E = "number greater than 4" = {5, 6}. Not E = "number not greater than 4" = {1, 2, 3, 4}. Together they cover all 6 outcomes, and they never overlap.

**2. The rule.** Since E and not E together cover everything:

> **P(E) + P(not E) = 1, so P(not E) = 1 − P(E)**

Check with Example 3: 1/3 + 2/3 = 1. ✓

**3. When to use it.** Use it whenever the question says "not", or when counting "not E" directly is harder than counting E.
- P(E) = 0.3, so P(not E) = 1 − 0.3 = 0.7.
- P(rain) = 0.25, so P(no rain) = 0.75.

**Step by step for this kind of question:** "The probability of NOT having the same birthday is 0.992. Find the probability of having the same birthday."
1. Name the events: E = same birthday, not E = not the same birthday.
2. Write the rule: P(E) = 1 − P(not E).
3. Substitute: P(E) = 1 − 0.992 = 0.008.

### Real-life examples

- **Weather forecast:** a 70% chance of rain means a 30% chance of no rain.
- **Match:** if one team's chance of winning (with no draw) is 0.62, the other team's chance is 0.38.

### Practice

{{< question n="1" source="Exercise 14.1 Q1 (i)" >}}
Complete: Probability of an event E + Probability of the event "not E" = ____.
{{< /question >}}

{{< question n="2" source="Exercise 14.1 Q5 (also 2023 paper Q11, 1 mark)" >}}
If P(E) = 0.05, what is the probability of "not E"?
{{< /question >}}

{{< question n="3" source="2022 paper Q11 (1 mark)" >}}
If P(E) = 0.3, then P(not E) = ____.\
(A) 0.3   (B) 1/3   (C) 0   (D) 0.7
{{< /question >}}

{{< callout type="tip" title="Good to know" >}}
- Write the subtraction as decimals with the same number of places: 1.000 − 0.992 = 0.008. This prevents slips like 0.08.
- The complement trick becomes very powerful in "at least one" questions (T9 and T11).
{{< /callout >}}

## T5 · Impossible and sure events: 0 ≤ P(E) ≤ 1

Textbook: the two questions after the complement rule (getting 8 on a die; getting a number less than 7), and the Note that follows.
{.source-line}

### Concept

**1. Impossible event.** An event that can never happen. A die has no face marked 8, so "getting 8" has 0 favourable outcomes.
P(getting 8) = 0/6 = **0**. The probability of an impossible event is 0.

**2. Sure (certain) event.** An event that always happens. Every face of a die is less than 7, so "getting a number less than 7" has all 6 outcomes favourable.
P = 6/6 = **1**. The probability of a sure event is 1.

**3. Every probability lies between 0 and 1.** In P(E) = favourable ÷ total, the favourable count is never less than 0 and never more than the total. So:

> **0 ≤ P(E) ≤ 1**

**How to answer "which cannot be a probability?":**
- Convert every option to a decimal: 2/3 = 0.67, 15% = 0.15, 0.7, −1.5.
- Strike out anything **negative** or **greater than 1**.
- A percentage is fine if it is between 0% and 100%. 15% = 0.15 is a valid probability.

### Real-life examples

- **Impossible:** the sun rising in the west tomorrow; drawing an orange sweet from a bag of only lemon sweets.
- **Sure:** today being followed by tomorrow; drawing a lemon sweet from a bag of only lemon sweets.

### Practice

{{< question n="1" source="Exercise 14.1 Q1 (ii), (iii), (v)" >}}
Complete the statements:\
(ii) The probability of an event that cannot happen is ____. Such an event is called ____.\
(iii) The probability of an event that is certain to happen is ____. Such an event is called ____.\
(v) The probability of an event is greater than or equal to ____ and less than or equal to ____.
{{< /question >}}

{{< question n="2" source="Exercise 14.1 Q4" >}}
Which of the following cannot be the probability of an event?\
(A) 2/3   (B) −1.5   (C) 15%   (D) 0.7
{{< /question >}}

{{< question n="3" source="2024 paper Q12 (1 mark)" >}}
Which of the following cannot be the probability of an event?\
(A) 0.3   (B) −1.5   (C) 15%   (D) 2/7
{{< /question >}}

{{< question n="4" source="2025 paper Q3 (1 mark)" >}}
If P(E) is the probability of an event "E", then\
A) P(E) ≥ 1   B) P(E) ≤ 0   C) 0 ≤ P(E) ≤ 1   D) P(E) ≤ 1
{{< /question >}}

{{< question n="5" source="Exercise 14.1 Q6" >}}
A bag contains lemon flavoured candies only. Malini takes out one candy without looking into the bag. What is the probability that she takes out (i) an orange flavoured candy? (ii) a lemon flavoured candy?
{{< /question >}}

{{< callout type="tip" title="Good to know" >}}
- Summary card to write out and keep:
  1. P(E) = favourable ÷ total
  2. 0 ≤ P(E) ≤ 1
  3. Impossible event = 0, sure event = 1
  4. P(E) + P(not E) = 1
  5. Sum of all elementary events = 1
- These five lines are the whole of the textbook's Summary (section 14.2). Every 1-mark question in the five papers comes from this card.
{{< /callout >}}
