---
title: "A Million Particles"
description: "Start with 2,400 points and a fingertip. What changes when you turn the count up to a million?"
category: "Graphics"
date: "2026-12-28"
source: "https://www.adnanwahab.com/blog/favorite-webgpu-games"
---

Hold your finger still in a field of moving dots. Pull them toward you for a few seconds. Then flip the force and push them away.

For an instant you get a little hollow planet.

<!-- study -->

This sketch uses 2,400 particles. What would it cost to do the same trick with a million?

## Count the questions

If every dot asks “where’s the finger?” once per frame, we have a million questions. At 60 frames per second that’s 60 million versions of the same small calculation. A GPU is a lovely place to ask a lot of independent questions at once.

Give the dots a new rule. Each one should steer away from any other dot that gets too close.

Now a naive version checks every possible pair. A million particles give you **499,999,500,000 pairs**. That's one frame.

## Draw a grid over the sky

Make each square as wide as the distance at which two dots start avoiding each other. Give every dot a home square. To find its neighbors, check that square and the eight around it.

If the dots are spread out, you've just saved an extraordinary amount of work.

Now go back to the sketch and hold your finger still again. Where do all those dots end up?

Right. In a handful of squares.

That's the first scene I'd use to test the million-particle version. Let the player spend ten seconds undoing the programmer's favorite assumption.
