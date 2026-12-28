---
title: "Simulating a City"
description: "What does one more floor buy you on a block with eight lots?"
category: "Simulation"
date: "2026-12-28"
source: "https://github.com/adnanwahab/happybearlandia"
---

Imagine you're playing a city builder. You change a zoning rule, eight little buildings grow taller, and the housing shortage disappears.

Wait. Who built all those apartments?

Start with a block of eight lots. Each building fits two homes per floor. Give the whole block permission to go up one more story and watch the number change.

<!-- study -->

## The missing button

Say you raise the height limit from two floors to four. The block could go from 32 homes to 64. So far we’ve drawn a picture of what would fit.

Now add a second button labeled **Wait five years**.

One owner gets a loan and rebuilds. A second owner gets a permit but runs out of money halfway through. Six owners like their buildings just fine. If the unfinished building is still a hole in the ground, how many homes do we have?

Eight in the new building. Twenty-four in the six that stayed put. Zero in the hole.

**Thirty-two.** Exactly where we started. And four households had to find somewhere to live while the hole was being dug.

## Keep the two maps

I'd like to be able to flip between the map of what’s allowed and the map of what actually got built in a particular run of the simulation. Click on the empty lot and see the month the loan fell through.

Then rewind to that month. Give the builder an extension. Keep everything else the same.

How long until those four households can come home?
