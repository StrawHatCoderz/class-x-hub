---
title: "Picking from a collection, and coins"
linkTitle: "Collections & coins"
navTitle: "Collections & coins"
crumb: "Collections & coins"
weight: 40
date: 2026-12-03T18:00:00+05:30
publishDate: 2026-12-03T18:00:00+05:30
draft: true
eyebrow: "Ch 14 · Probability"
lead: "Count objects in bags and boxes the same way every time, then list the outcomes for two coins and three tosses."
toc: true
---

## T8 · Picking one object from a collection

Textbook: Example 7 (class representative), Example 8 (marbles).
{.source-line}

### Concept

Many questions describe a box or bag with several groups of objects. The method never changes:

1. **Total = add up every group.** This is the denominator.
2. **Favourable = add up only the groups that match the event.**
3. **Divide and simplify.**
4. **Check:** the probabilities of all the groups should add up to 1.

"Drawn at random" just means every object is equally likely to be picked.

**Worked example (textbook Example 7).** There are 40 students in Class X: 25 girls and 15 boys. The teacher writes each name on identical cards, mixes them in a bag and draws one. What is the probability that the name is of (i) a girl? (ii) a boy?
1. Total = 40.
2. (i) Girls = 25. P = 25/40 = **5/8**.
3. (ii) Boys = 15. P = 15/40 = **3/8**. Or 1 − 5/8 = 3/8.

**Worked example (textbook Example 8).** A box has 3 blue, 2 white and 4 red marbles. One marble is drawn at random. What is the probability that it is (i) white? (ii) blue? (iii) red?
1. Total = 3 + 2 + 4 = 9.
2. (i) P(W) = **2/9**. (ii) P(B) = 3/9 = **1/3**. (iii) P(R) = **4/9**.
3. Check: 2/9 + 3/9 + 4/9 = 9/9 = 1. ✓

### Real-life examples

- **Choosing a class monitor by lottery.**
- **Piggy bank:** when you shake it, the coin that falls out is more likely to be the type you have most of.
- **Numbered tokens:** a token is drawn at a shop's lucky draw.

### Practice

{{< question n="1" source="Exercise 14.1 Q9" >}}
A box contains 5 red marbles, 8 white marbles and 4 green marbles. One marble is taken out of the box at random. What is the probability that the marble taken out will be (i) red? (ii) white? (iii) not green?
{{< /question >}}

{{< question n="2" source="Exercise 14.1 Q10" >}}
A piggy bank contains hundred 50p coins, fifty ₹1 coins, twenty ₹2 coins and ten ₹5 coins. If it is equally likely that one of the coins will fall out when the bank is turned upside down, what is the probability that the coin (i) will be a 50p coin? (ii) will not be a ₹5 coin?
{{< /question >}}

{{< question n="3" source="Exercise 14.1 Q16" >}}
12 defective pens are accidentally mixed with 132 good ones. It is not possible to just look at a pen and tell whether or not it is defective. One pen is taken out at random from this lot. Determine the probability that the pen taken out is a good one.
{{< /question >}}

{{< question n="4" source="Exercise 14.1 Q18" >}}
A box contains 90 discs which are numbered from 1 to 90. If one disc is drawn at random from the box, find the probability that it bears (i) a two-digit number (ii) a perfect square number (iii) a number divisible by 5.
{{< /question >}}

{{< callout type="tip" title="Good to know" >}}
- Q10 is a trap: learners add the rupee values (₹50 + ₹50 + ₹40 + ₹50). The question is about **which coin falls**, so count coins.
- Q18 teaches counting a range. "How many numbers from a to b?" = b − a + 1. Two-digit numbers 10 to 90: 90 − 10 + 1 = 81.
{{< /callout >}}

## T9 · Two coins, and one coin tossed three times

Textbook: Example 9; Exercise 14.1 Q23 and Q25 (i).
{.source-line}

### Concept

**1. Two different coins tossed together.** Name the coins (₹1 first, ₹2 second) and list every pair:

| ₹1 coin | ₹2 coin | Outcome |
|---|---|---|
| H | H | (H, H) |
| H | T | (H, T) |
| T | H | (T, H) |
| T | T | (T, T) |

That is **4 equally likely outcomes**. (H, T) and (T, H) are **different** outcomes: in one the ₹1 coin shows the head, in the other the ₹2 coin does.

**2. "At least one head"** means one head or two heads: (H, H), (H, T), (T, H), so 3 outcomes.

**Worked example (textbook Example 9).** Harpreet tosses two different coins (₹1 and ₹2). What is the probability that she gets at least one head?
1. Total = 4.
2. Favourable = 3: (H, H), (H, T), (T, H).
3. P = **3/4**.
4. Complement method: "at least one head" is the complement of "no head" = (T, T). P(no head) = 1/4, so P(at least one head) = 1 − 1/4 = 3/4.

**3. A coin tossed three times.** Each toss has 2 results, so there are 2 × 2 × 2 = **8 outcomes**. List them systematically:
HHH, HHT, HTH, THH, HTT, THT, TTH, TTT.

**4. Tossing one coin twice = tossing two coins once.** Both give the same list of outcomes.

### Real-life examples

- **"Best of" coin games:** two friends toss twice to decide who gets the window seat.
- **Gender of two children:** if boy and girl are equally likely, the four possibilities are BB, BG, GB, GG, just like the coins.

### Practice

{{< question n="1" source="Exercise 14.1 Q23" >}}
A game consists of tossing a one rupee coin 3 times and noting its outcome each time. Hanif wins if all the tosses give the same result, i.e., three heads or three tails, and loses otherwise. Calculate the probability that Hanif will lose the game.
{{< /question >}}

{{< question n="2" source="Exercise 14.1 Q25 (i)" >}}
Is this argument correct? Give reasons. "If two coins are tossed simultaneously there are three possible outcomes, two heads, two tails or one of each. Therefore, for each of these outcomes, the probability is 1/3."
{{< /question >}}

{{< callout type="tip" title="Good to know" >}}
- Compare Q25 (i) with Q25 (ii) from T1. Odd/even on a die really is 50-50, but "two heads / two tails / one each" is not. The difference is whether each named result covers the same number of basic outcomes.
- For any number of coins, total outcomes = 2 × 2 × ... (once per coin): 2, 4, 8, 16.
{{< /callout >}}
