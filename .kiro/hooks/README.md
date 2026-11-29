# Kiro Hooks — Haunted Ops

This folder holds the project's Kiro agent hooks (`.kiro.hook` files, Kiro IDE
format). Hooks are part of the Kiroween submission evidence: they show Kiro was
used as a real development tool, not just mentioned.

Planned hooks (to be created/verified in the Kiro IDE or CLI during the build):

1. `check-spec-on-save.kiro.hook` — when a file under `.kiro/specs/` is saved,
   ask Kiro to check requirements/design/tasks for inconsistencies.
2. `readme-on-feature.kiro.hook` — when a new source file is created, prompt to
   update README.md's feature list.

Hook files will be added here as they are created during the build sessions;
this README documents intent so the folder is meaningful from day one.
