---
lang: "en"
title: "FuZo and keeping track of an amateur match"
description: "What changes when the invitation, score, and standings belong to the same match."
date: "2026-04-18"
tags: ["product", "architecture"]
archive: true
format: experiment
---

FuZo explored a problem in amateur football: the invitation might stay in one group chat and the score in another. Anyone looking back on a season has to reconstruct the matches before they can add anything up.

## What to record

An invitation, a match played, and a confirmed result mean different things. The score feeds the standings once it has been confirmed. Attendance and past performance can then be derived with rules the team can understand.

## What to test first

A useful prototype test is to correct a score after confirmation. The correction should show up in both the history and the standings. The gamification and analysis ideas in the original note depended on getting that record right first.
