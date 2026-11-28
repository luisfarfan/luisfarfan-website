---
lang: en
title: "Tell a failed test from one that never started"
description: "Reproduce REIN’s checks for distinguishing code failures, environment problems, and timeouts."
date: "2026-11-28"
tags: [engineering, developer-tools, ai]
format: tutorial
series: agentic-engineering
projects: [rein]
repositories: [{name: "REIN on GitHub", url: "https://github.com/luisfarfan/rein-agentic-kit"}]
---

When a test exits nonzero, the next step depends on what ran. A failed assertion points to the code’s behavior. A missing command points to the environment. [REIN](/en/projects/rein/) preserves that distinction in the result a reviewer receives.

## Run the repository’s checks

From a copy of the public repository, run the verification module’s tests. The command uses `unittest` and matches REIN’s configuration for running an individual module.

```sh
git clone https://github.com/luisfarfan/rein-agentic-kit.git
cd rein-agentic-kit
git checkout 1406c03bab627ff7a5ba8e07dc64c144048189ae
python3 -m unittest tests.test_verify_commands -v
```

In the [verification code](https://github.com/luisfarfan/rein-agentic-kit/blob/1406c03bab627ff7a5ba8e07dc64c144048189ae/plugins/rein/lib/verify.py), exit codes 126 and 127 indicate that the command could not be invoked. A timeout has its own outcome. When the process returns a different nonzero code, its output can help distinguish certain setup problems from failures reported by a test.

## Read the signals from the command

```mermaid
flowchart LR
  accTitle: Signals collected during command verification
  accDescr: The runner reports whether the command started, whether it completed, and what failure evidence it produced.
  A["Configured command"] --> B["Runner"]
  B --> C["Exit code"]
  B --> D["First lines of output"]
  B --> E["Timeout"]
  C --> F["Verification outcome"]
  D --> F
  E --> F
```

A wrapper like `npm run` can start correctly and return an ordinary failure code because the requested script is missing. REIN also looks for known messages like `missing script:`. The heuristic depends on those messages. If a wrapper starts printing different text, the exit code can still be ambiguous.

## What each command establishes

`rein verify` checks whether configured commands can run. To decide whether a change’s checks passed, the [REIN README](https://github.com/luisfarfan/rein-agentic-kit/blob/1406c03bab627ff7a5ba8e07dc64c144048189ae/README.md) documents the outcomes of `rein gate`: 0 when checks pass, 1 when they fail, and 126 when the result cannot be verified.
