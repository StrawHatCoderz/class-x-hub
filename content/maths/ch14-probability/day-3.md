---
title: "Playing cards & complement word problems"
linkTitle: "Playing cards"
navTitle: "Playing cards"
crumb: "Playing cards"
weight: 30
date: 2026-12-02T18:00:00+05:30
publishDate: 2026-12-02T18:00:00+05:30
draft: true
eyebrow: "Ch 14 · Probability"
lead: "Build the 52-card deck from scratch so every card count comes easily, then use the complement rule in word problems."
toc: true
---

## T6 · Playing cards

Textbook: paragraph before Example 4, Example 4.
{.source-line}

### Concept

**1. The deck.** 52 cards, divided into **4 suits** of **13 cards** each.

| Suit | Symbol | Colour | Cards |
|---|---|---|---|
| Spades | ♠ | Black | 13 |
| Clubs | ♣ | Black | 13 |
| Hearts | ♥ | Red | 13 |
| Diamonds | ♦ | Red | 13 |

**2. Inside every suit** (13 cards): Ace, King, Queen, Jack, 10, 9, 8, 7, 6, 5, 4, 3, 2.
- **Face cards** are King, Queen and Jack. The Ace is **not** a face card.
- So each suit has 3 face cards.

**3. The counts to memorise:**

| What | How to work it out | Count |
|---|---|---|
| Red cards | hearts + diamonds = 13 + 13 | 26 |
| Black cards | spades + clubs = 13 + 13 | 26 |
| Cards of one suit | | 13 |
| Aces | one per suit × 4 | 4 |
| Kings (same for queens, jacks, any number) | one per suit × 4 | 4 |
| Red kings | king of hearts + king of diamonds | 2 |
| Face cards | 3 per suit × 4 suits | 12 |
| Red face cards | 3 × 2 red suits | 6 |
| One named card (e.g. jack of hearts) | | 1 |

**4. Method.** "Well-shuffled" means every card is equally likely. Total is always 52. Count the favourable cards from the table.

**Worked example (textbook Example 4).** One card is drawn from a well-shuffled deck of 52 cards. Calculate the probability that the card will (i) be an ace, (ii) not be an ace.
1. Total = 52.
2. (i) Aces = 4. P(ace) = 4/52 = **1/13**.
3. (ii) Not an ace = 52 − 4 = 48. P = 48/52 = **12/13**. Or by the complement rule: 1 − 1/13 = 12/13.

### Real-life examples

- **Card games** such as rummy: knowing there are only 4 aces in 52 cards tells you an ace is a rare draw.
- **Magic trick:** a magician asks you to "pick a card". Without tricks, the chance of guessing your card is 1/52.

### Practice

{{< question n="1" source="Exercise 14.1 Q14" >}}
One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting (i) a king of red colour (ii) a face card (iii) a red face card (iv) the jack of hearts (v) a spade (vi) the queen of diamonds.
{{< /question >}}

{{< question n="2" source="2022 paper Q32(b) (8 marks)" >}}
One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting (i) a king of black colour (ii) a face card (iii) a spade (iv) a card not a heart.
{{< /question >}}

{{< question n="3" source="2023 paper Q32(b) (8 marks)" >}}
One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting (i) a king of red colour (ii) a face card (iii) a jack of hearts (iv) a spade.
{{< /question >}}

{{< question n="4" source="2024 paper Q32(b) (8 marks)" >}}
One card is drawn from a well-shuffled deck of 52 cards. Find the probability of getting (i) a face card (ii) a spade (iii) the queen of diamonds (iv) the king of hearts.
{{< /question >}}

{{< question n="5" source="2025 paper Q31(a) (8 marks)" >}}
One card is drawn from a well-shuffled deck of 52 cards. Calculate the probability that the card will (i) be an ace (ii) not be an ace (iii) a face card and (iv) a spade.
{{< /question >}}

{{< callout type="tip" title="Good to know" >}}
- The card question has been the **8-mark Section IV question in four of the five papers** (2022, 2023, 2024, 2025). The answers always come from the same count table, so mastering this table secures 8 marks.
- In the 8-mark answer, write each part on its own line as: event, favourable count, total, fraction, simplified fraction. This earns step marks even if one simplification is wrong.
- Common mistake: using 4 for every question. Always ask "how many cards **of this exact kind** are there?" before writing a number.
{{< /callout >}}

## T7 · Using the complement in word problems

Textbook: Example 5 (tennis match) and Example 6 (birthdays).
{.source-line}

### Concept

This is the T4 rule applied to sentences. The skill is recognising that the two events in the story are complementary, meaning exactly one of them must happen.

**Worked example (textbook Example 5).** Sangeeta and Reshma play a tennis match. The probability of Sangeeta winning is 0.62. What is the probability of Reshma winning?
1. A tennis match has a winner, so exactly one of them wins. "Reshma wins" = "Sangeeta does not win".
2. P(Reshma) = 1 − P(Sangeeta) = 1 − 0.62 = **0.38**.

**Worked example (textbook Example 6).** Savita and Hamida are friends. What is the probability that both will have (i) different birthdays? (ii) the same birthday? (Ignore leap years.)
1. Savita's birthday can be any day. Hamida's birthday can be any of 365 days, all equally likely.
2. (i) For different birthdays, Hamida can have any day except Savita's: 365 − 1 = 364 favourable. P = **364/365**.
3. (ii) Same birthday is the complement of different birthdays: P = 1 − 364/365 = **1/365**.

**How to spot it:** the question gives one probability and asks for the "opposite" one (win/lose, same/different, red/not red). Write the rule first, then substitute.

### Real-life examples

- **Exam:** if the chance of passing is 0.85, the chance of failing is 0.15.
- **Bus:** if the chance the bus is on time is 0.7, the chance it is late is 0.3.

### Practice

{{< question n="1" source="Exercise 14.1 Q7" >}}
It is given that in a group of 3 students, the probability of 2 students not having the same birthday is 0.992. What is the probability that the 2 students have the same birthday?
{{< /question >}}

{{< question n="2" source="Exercise 14.1 Q8" >}}
A bag contains 3 red balls and 5 black balls. A ball is drawn at random from the bag. What is the probability that the ball drawn is (i) red? (ii) not red?
{{< /question >}}

{{< callout type="tip" title="Good to know" >}}
- The "3 students" in Q7 is extra information. The answer only needs the 0.992. Underline the number that is given and the event that is asked, and ignore the rest.
{{< /callout >}}
