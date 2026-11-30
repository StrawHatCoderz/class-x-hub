---
title: "Equally likely outcomes & the probability formula"
linkTitle: "Outcomes & the formula"
navTitle: "Outcomes & the formula"
crumb: "Outcomes & the formula"
weight: 10
date: 2026-11-30T18:00:00+05:30
publishDate: 2026-11-30T18:00:00+05:30
eyebrow: "Ch 14 · Probability"
lead: "What “equally likely” means, and the one formula every probability question uses: favourable outcomes ÷ total outcomes."
toc: true
---

## T1 · Equally likely outcomes

Textbook: section 14.1, opening pages (coin, die, bag with 4 red balls and 1 blue ball).
{.source-line}

### Concept

**1. Experiment and outcome.** An *experiment* is any action whose result we cannot know in advance: tossing a coin, throwing a die, taking a ball out of a bag without looking. Each possible result is an *outcome*.

- Tossing a coin: 2 outcomes, Head (H) or Tail (T).
- Throwing a die: 6 outcomes, 1, 2, 3, 4, 5, 6.

**2. Fair (unbiased) and random.** A coin is *fair* when it is perfectly symmetrical, so it has no reason to land on one side more often than the other. A *random* toss means the coin falls freely, with no one controlling it. In this chapter "a die" always means a fair die.

**3. Equally likely.** Outcomes are *equally likely* when each one has the same chance of happening. Head and tail on a fair coin are equally likely. The six faces of a fair die are equally likely.

**4. Not every experiment has equally likely outcomes.** A bag has 4 red balls and 1 blue ball. If we ask "red or blue?", red is much more likely, because there are 4 red balls and only 1 blue. So "red" and "blue" are *not* equally likely outcomes. But each individual *ball* is equally likely to be picked. The trick is to think about the individual objects, not the colour names.

**Rule for the rest of the chapter:** the textbook assumes all experiments have equally likely outcomes. When you count, always count the individual objects (each ball, each card, each face) so that each one really is equally likely.

### Real-life examples

- **Cricket toss:** the captain calls heads or tails. Both teams accept it because a fair coin gives each side the same chance.
- **Picking a chit from a box:** if 5 names are written on identical chits, each person has the same chance. If one name is written on 4 chits, that person is more likely to be picked.
- **Car starting:** "starts" or "does not start" are two results, but they are not equally likely. A new car usually starts.

### Practice

{{< question n="1" source="Exercise 14.1 Q2" >}}
Which of the following experiments have equally likely outcomes? Explain.\
(i) A driver attempts to start a car. The car starts or does not start.\
(ii) A player attempts to shoot a basketball. She/he shoots or misses the shot.\
(iii) A trial is made to answer a true-false question. The answer is right or wrong.\
(iv) A baby is born. It is a boy or a girl.
{{< /question >}}

{{< question n="2" source="Exercise 14.1 Q3" >}}
Why is tossing a coin considered to be a fair way of deciding which team should get the ball at the beginning of a football game?
{{< /question >}}

{{< question n="3" source="Exercise 14.1 Q25 (ii)" >}}
Is this argument correct? Give reasons. "If a die is thrown, there are two possible outcomes, an odd number or an even number. Therefore, the probability of getting an odd number is 1/2."
{{< /question >}}

{{< callout type="tip" title="Good to know" >}}
- When you are unsure whether outcomes are equally likely, ask: "If I repeated this many times, would each result come up about equally often?"
- Q25 (i), about two coins, looks similar but is **wrong**. It is covered in T9 (Collections & coins), so you can compare the two.
{{< /callout >}}

## T2 · The probability formula

Textbook: section 14.1, definition of theoretical probability, Example 1, Example 2.
{.source-line}

### Concept

**1. Two kinds of probability.**
- *Experimental (empirical) probability* is learnt in Class IX: you actually repeat the experiment many times and count. P(E) = number of trials in which E happened ÷ total number of trials.
- *Theoretical (classical) probability* is what this chapter teaches. You do not repeat anything. You reason it out, assuming the outcomes are equally likely. This is useful when repeating is impossible, for example a satellite launch.

**2. The formula.** An *event* E is a result we are interested in, such as "getting a head" or "getting an even number".

> **P(E) = (Number of outcomes favourable to E) ÷ (Number of all possible outcomes of the experiment)**

"Favourable" simply means "the outcomes where E happens".

**3. The three-step method (use it every time):**
1. **List or count all possible outcomes.** This is the denominator.
2. **Count the outcomes where the event happens.** This is the numerator.
3. **Divide and simplify.**

**Worked example (textbook Example 1).** A coin is tossed once. Find P(head) and P(tail).
1. All outcomes: H, T. Total = 2.
2. Favourable to "head": H. Count = 1.
3. P(head) = 1/2. In the same way, P(tail) = 1/2.

**Worked example (textbook Example 2).** A bag has a red ball, a blue ball and a yellow ball, all the same size. Kritika takes out one ball without looking. Find P(yellow), P(red), P(blue).
1. All outcomes: red, blue, yellow. Total = 3.
2. Favourable to "yellow": 1 ball.
3. P(yellow) = 1/3. In the same way, P(red) = 1/3 and P(blue) = 1/3.

The formula was given by Pierre Simon Laplace in 1795.

### Real-life examples

- **Lucky draw:** 200 tickets are sold and you bought 5. Your chance of winning = 5/200 = 1/40.
- **Spinner in a board game:** a spinner with 8 equal sections. The chance of landing on one particular number = 1/8.
- **Choosing a sweet without looking:** a box has 3 chocolates and 7 toffees. The chance of a chocolate = 3/10.

### Practice

{{< question n="1" source="Exercise 14.1 Q11" >}}
Gopi buys a fish from a shop for his aquarium. The shopkeeper takes out one fish at random from a tank containing 5 male fish and 8 female fish. What is the probability that the fish taken out is a male fish?
{{< /question >}}

{{< question n="2" source="Exercise 14.1 Q12 (also asked as 2026 paper Q31(a), 8 marks)" >}}
A game of chance consists of spinning an arrow which comes to rest pointing at one of the numbers 1, 2, 3, 4, 5, 6, 7, 8, and these are equally likely outcomes. What is the probability that it will point at (i) 8? (ii) an odd number? (iii) a number greater than 2? (iv) a number less than 9?
{{< /question >}}

{{< question n="3" source="Exercise 14.1 Q19" >}}
A child has a die whose six faces show the letters A, B, C, D, E, A. The die is thrown once. What is the probability of getting (i) A? (ii) D?
{{< /question >}}

{{< callout type="tip" title="Good to know" >}}
- **Always write the fraction before simplifying** (for example 4/8, then 1/2). In the exam, the unsimplified fraction with the correct working usually earns most of the marks.
- Check: the numerator can never be larger than the denominator. If it is, you have counted wrongly.
{{< /callout >}}
