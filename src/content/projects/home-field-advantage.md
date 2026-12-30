---
layout: post
title: "Home-Field Advantage"
subtitle: "Is the NFL's home edge real — and is it fading?"
thumbnail: /assets/images/home-field-advantage/thumbnail.jpg
image: /assets/images/og-home-field-advantage.png
description: "Exploratory analysis of 6,175 NFL regular-season games (2000–2023): home teams won 56.26% of games with a winner, by +2.23 points on average, and won less often in 2015–2023 than in 2000–2008."
date: 2026-02-11
---

Ask any fan, broadcaster, or bettor and you'll hear the same thing: teams play better at home. The
crowd, the travel, the familiar turf — it all supposedly adds up to a real edge. But "everybody knows
it" isn't evidence. So I went looking for the actual number.

I pulled every NFL regular-season game from 2000 to 2023 — **6,175 games** — to answer two questions:
is home-field advantage real, and has it changed?

> This page is the story. For the full methodology — data sourcing, cleaning decisions, and how the
> sample was built — see the [technical report →](/projects/home-field-advantage-report).

## The short answer

Home-field advantage is real. Of the 6,161 games that had a winner (14 ended in ties), home teams won
**56.26%**, and across all 6,175 games they outscored visitors by an average of **+2.23 points**. Over six thousand games, a six-point edge on a
coin flip isn't noise — it's a genuine pattern.

But it has slipped in recent seasons.

## The edge dropped after 2018

<figure>
<picture>
<source media="(max-width: 600px)" srcset="/assets/images/home-field-advantage/home_win_trend-phone.png" width="1080" height="1020" />
<img src="/assets/images/home-field-advantage/home_win_trend.png" width="1520" height="860" alt="Line chart of NFL home win rate by season, 2000 to 2023. Most seasons fall between 53% and 60%. The high is 61.3% in 2003 and the low is 49.8% in 2020, the only season below 50%." />
</picture>
<figcaption>Home win rate by regular season, 2000–2023. The scale starts near 48%, not zero.</figcaption>
</figure>

Year to year, home win rate bounces around a lot. Comparing nine-season averages, home teams have won less often lately:

- **2000–2008 average:** 57.03%
- **2015–2023 average:** 54.84%
- **The drop:** 2.19 percentage points

A five-year rolling average strips out the season-to-season noise and shows when the drop happened.

<figure>
<picture>
<source media="(max-width: 600px)" srcset="/assets/images/home-field-advantage/rolling_avg-phone.png" width="1080" height="1020" />
<img src="/assets/images/home-field-advantage/rolling_avg.png" width="1520" height="860" alt="Line chart of the five-year rolling average of home win rate over the season-by-season rate. The average stays near 57% from the mid-2000s through 2018, then falls each season to 53.0% in 2023." />
</picture>
<figcaption>Five-year rolling average, 2000–2023. The first four points average only the seasons available so far. The scale starts near 48%, not zero.</figcaption>
</figure>

Most of the drop is recent: home teams averaged about 57.1% from 2000 to 2018 and 53.0% from 2019 to
2023. That second stretch is only five seasons, and it includes 2020.

I used a five-year window on purpose: two or three years still jumps around enough to make ordinary
swings look like real trend breaks, while a very long window hides genuine shifts. Five years is the
middle ground — smooth enough to read the trend, sharp enough to still show a shock like 2020.

## 2020: the year home barely mattered

2020 is the only season in the sample where home teams *didn't* win a majority — **49.80%**, the
lowest of the 24 years (the high was 2003 at 61.33%). Stadiums sat empty or near-empty through the
pandemic, which makes crowd noise the obvious suspect. But I'm not going to overclaim it: the data
shows the dip, not the reason for it. Home win rate climbs back after 2020 — it just hasn't returned
to the early-2000s norm.

## It's not just wins — it's margin

A win is binary, so it hides *how much* home teams win by. The scoring margin fills that in.

<figure>
<picture>
<source media="(max-width: 600px)" srcset="/assets/images/home-field-advantage/margin_distribution-phone.png" width="1080" height="1020" />
<img src="/assets/images/home-field-advantage/margin_distribution.png" width="1520" height="860" alt="Bar chart of games by winning margin. Visitors won 2,695 games and home teams won 3,466. Close games are the most common on both sides, and home wins outnumber visitor wins at most margins." />
</picture>
<figcaption>Games by winning margin, in three-point groups. The 14 ties are not shown.</figcaption>
</figure>

Home teams don't only win more often — they carry a positive average margin of **+2.23 points**
(23.17 scored to 20.94 allowed). The advantage shows up in the scoreboard, not just the win column.

## What I can — and can't — say

The honest read: home-field advantage still exists, but it has been weaker since 2019 than it was
in the two decades before.
What the data *doesn't* support is the bigger claims — that the edge is gone, that crowd noise is the
sole cause, or that any of this proves causation. The dataset has no attendance, travel, injury, or
team-strength controls, so it can describe the trend without explaining why it's happening.

## Why it matters

Home teams won less often in 2015–2023 than in 2000–2008, by 2.19 percentage points. Anyone building a
forecasting model should revisit historical home-field assumptions rather than carry them forward.
Working out how much of the change reflects team strength, attendance, travel or other factors would
take further analysis.

If I took this further, I'd add attendance data to test the crowd-noise idea head-on, separate out
neutral-site and international games, and bring in team-strength controls to start moving from *what
happened* toward *why*.

---

*Full data sourcing, cleaning, and methodology: [Home-Field Advantage — Technical Report →](/projects/home-field-advantage-report)*

**Full code:** [github.com/hamptonabbott/home-field-advantage](https://github.com/hamptonabbott/home-field-advantage)
