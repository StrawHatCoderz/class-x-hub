---
title: "Without replacement, and two dice"
linkTitle: "Two dice"
navTitle: "Two dice"
crumb: "Two dice"
weight: 50
date: 2026-12-04T18:00:00+05:30
publishDate: 2026-12-04T18:00:00+05:30
draft: true
eyebrow: "Ch 14 · Probability"
lead: "What changes when an item is not put back, then the 36-outcome table for two dice."
toc: true
---

## T10 · Defective items, acceptance conditions, and drawing without replacement

Textbook: Example 12 (shirts); Exercise 14.1 Q15, Q17, Q21.
{.source-line}

### Concept

**1. Acceptance conditions.** Some questions describe who accepts which items. Translate the sentence into a list of groups.

**Worked example (textbook Example 12).** A carton has 100 shirts: 88 good, 8 with minor defects, 4 with major defects. Jimmy accepts only good shirts. Sujatha rejects only shirts with major defects. One shirt is drawn at random. What is the probability that it is (i) acceptable to Jimmy? (ii) acceptable to Sujatha?
1. Total = 100.
2. (i) Jimmy accepts the good shirts only: 88. P = 88/100 = **0.88**.
3. (ii) Sujatha rejects only the major defects, so she accepts good + minor = 88 + 8 = 96. P = 96/100 = **0.96**.

**2. Drawing without replacement.** Sometimes one item is taken out and **not put back**, and then a second item is drawn. For the second draw:
- The **total goes down by 1**.
- If the removed item was of the kind you are counting, the **favourable count also goes down by 1**.

Method for the second draw:
1. Write what was removed.
2. New total = old total − 1.
3. New favourable = count what is **left** of the wanted kind.
4. Divide.

Short example (from Exercise Q17): 20 bulbs, 4 defective, so 16 good. A good bulb is drawn and not replaced. Now 19 bulbs are left, of which 15 are good. P(next is good) = 15/19.

### Real-life examples

- **Quality check:** a shopkeeper accepts minor scratches but not cracks, so his "acceptable" group is bigger than a strict buyer's.
- **Picking chocolates from a box and eating them:** each pick leaves fewer chocolates, so the chances change for the next pick.

### Practice

{{< question n="1" source="Exercise 14.1 Q21" >}}
A lot consists of 144 ball pens of which 20 are defective and the others are good. Nuri will buy a pen if it is good, but will not buy if it is defective. The shopkeeper draws one pen at random and gives it to her. What is the probability that (i) she will buy it? (ii) she will not buy it?
{{< /question >}}

{{< question n="2" source="Exercise 14.1 Q17 (i)" >}}
A lot of 20 bulbs contains 4 defective ones. One bulb is drawn at random from the lot. What is the probability that this bulb is defective? (ii) Suppose the bulb drawn in (i) is not defective and is not replaced. Now one bulb is drawn at random from the rest. What is the probability that this bulb is not defective?
{{< /question >}}

{{< question n="3" source="Exercise 14.1 Q15" >}}
Five cards, the ten, jack, queen, king and ace of diamonds, are well-shuffled with their face downwards. One card is then picked up at random. (i) What is the probability that the card is the queen? (ii) If the queen is drawn and put aside, what is the probability that the second card picked up is (a) an ace? (b) a queen?
{{< /question >}}

{{< callout type="tip" title="Good to know" >}}
- In without-replacement questions, write the "left in the bag" list before calculating. It takes 10 seconds and removes almost every error.
- Q15 (ii)(b) joins T5 (impossible event = 0) with this topic, which is a favourite way to test both ideas at once.
{{< /callout >}}

## T11 · Two dice thrown together

Textbook: Example 13 and Fig. 14.3; Exercise 14.1 Q22 and Q24.
{.source-line}

### Concept

**1. All outcomes.** Two dice (one blue, one grey) are thrown together. Each die shows 1 to 6, so there are 6 × 6 = **36 outcomes**. Write each one as an ordered pair (blue, grey):

| Blue \ Grey | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| **1** | (1,1) | (1,2) | (1,3) | (1,4) | (1,5) | (1,6) |
| **2** | (2,1) | (2,2) | (2,3) | (2,4) | (2,5) | (2,6) |
| **3** | (3,1) | (3,2) | (3,3) | (3,4) | (3,5) | (3,6) |
| **4** | (4,1) | (4,2) | (4,3) | (4,4) | (4,5) | (4,6) |
| **5** | (5,1) | (5,2) | (5,3) | (5,4) | (5,5) | (5,6) |
| **6** | (6,1) | (6,2) | (6,3) | (6,4) | (6,5) | (6,6) |

(1, 4) and (4, 1) are **different** outcomes: blue 1 and grey 4 is not the same as blue 4 and grey 1. Draw this table from memory before every two-dice question.

**2. Sums.** Every diagonal running from top-right to bottom-left has the same sum:

| Sum | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Outcomes | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |

The counts rise from 1 to 6 (at sum 7), then fall back to 1. They add up to 36.

**Worked example (textbook Example 13).** What is the probability that the sum is (i) 8? (ii) 13? (iii) less than or equal to 12?
1. Total = 36.
2. (i) Sum 8: (2,6), (3,5), (4,4), (5,3), (6,2), 5 outcomes. P = **5/36**.
3. (ii) Sum 13: the biggest possible sum is 6 + 6 = 12, so this is impossible. P = 0/36 = **0**.
4. (iii) Every sum is 12 or less, so this is a sure event. P = 36/36 = **1**.

**3. Throwing one die twice = throwing two dice once** (textbook hint in Q24). Use the same 36-outcome table.

### Real-life examples

- **Ludo and Snakes & Ladders:** with two dice, a total of 7 is the most common roll, which is why some board games reward it.
- **Board-game strategy:** players who know that 2 and 12 come up only 1 time in 36 do not count on them.

### Practice

{{< question n="1" source="2025 paper Q21 (4 marks)" >}}
Two dice, one blue and one grey, are thrown at the same time. What is the probability that the sum of the two numbers appearing on their tops is (i) 6 (ii) 12 (iii) 9 (iv) 13?
{{< /question >}}

{{< question n="2" source="2026 paper Q27 (4 marks)" >}}
Two dice are thrown at the same time. Based on the above data create 4 questions similar to the example given below: "What is the probability that the sum of two numbers appearing on the top of the dice is 8?"
{{< /question >}}

{{< question n="3" source="Exercise 14.1 Q22" >}}
Refer to Example 13. (i) Complete the following table:

| Event: "Sum on 2 dice" | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Probability | 1/36 | | | | | | 5/36 | | | | 1/36 |

(ii) A student argues that "there are 11 possible outcomes 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 and 12. Therefore, each of them has a probability 1/11." Do you agree with this argument? Justify your answer.
{{< /question >}}

{{< question n="4" source="Exercise 14.1 Q24" >}}
A die is thrown twice. What is the probability that (i) 5 will not come up either time? (ii) 5 will come up at least once? [Hint: throwing a die twice and throwing two dice simultaneously are treated as the same experiment.]
{{< /question >}}

{{< callout type="tip" title="Good to know" >}}
- Two-dice questions are the 4-mark Section III question in both 2025 and 2026. The table plus the sum-count row answer every version.
- For "at least once", always use 1 − P(never). It avoids counting (5,5) twice.
{{< /callout >}}
