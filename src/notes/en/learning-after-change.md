---
title: "When is it worth trying again?"
summary: "A video frame comes back late. What could the next frame tell us about a decision that used to work?"
date: 2026-12-07
---

Imagine two small computers sharing a live video feed. For most of the morning, sending frames to the second device has kept the first one free for other work. Then a result arrives too late to use. The next frame is already waiting. I’m interested in the choice a controller faces in that instant. How much weight should one late result carry against a morning of good ones?

Keeping the next few frames on the first device buys time. It also leaves a gap in the controller’s knowledge. Each frame processed locally tells it how busy the first device is. Meanwhile, the queue on the second device could clear without the controller ever seeing it happen. Sending one frame back there would give it a fresh observation, at the risk of missing another deadline.

This is what draws me to active inference. An action helps decide which evidence an agent gets to see next. I’d like to put two versions of that morning side by side. In one, the second device slows for a moment. In the other, it stays slow. Both agents see the same first late frame. I’d want to watch which frame each agent sends next, and what finally persuades it to change its mind.
