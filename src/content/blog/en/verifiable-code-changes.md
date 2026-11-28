---
lang: "en"
title: "What makes a code change verifiable"
description: "Three questions for reviewing agent-produced work before merging it."
date: "2026-11-28"
tags: [ai, engineering, developer-tools]
format: note
series: agentic-engineering
projects: [rein]
---

When an agent proposes a change, the diff is the beginning of the review. You need to know what was checked, what evidence exists, and what remains open. That distinction is the starting point of [REIN](/en/projects/rein/).

## What behavior changed?

Describe it in terms of the user or the system. In a scene editor, for example, “an edit against a stale revision is rejected” is easier to verify than “concurrency improvements.”

## Which test distinguishes the result?

A passing result says little if the test would also have passed before the change. A check that recreates the condition and observes the response tells you more than a long command list.

## Who reviewed the assumptions?

With a small change, reading the diff and running the relevant checks may be enough. When the decision crosses several components or depends on delicate assumptions, independent review can reveal what the implementer has started to take for granted.
