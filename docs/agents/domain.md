# Domain Docs

How the engineering skills consume a project's domain documentation when exploring its
codebase.

Each project is its own repository. Paths below are relative to that repository's root.
AgentKit itself is a meta-repository: it has no `GLOSSARY.md` and no `docs/adr/`. Its root
`GLOSSARY-MAP.md` maps the projects, not the internals of one project.

## Before exploring, read these

- **`GLOSSARY.md`** at the project root, or
- **`GLOSSARY-MAP.md`** at the project root if it exists: it points at one `GLOSSARY.md` per
  context. Read each one relevant to the topic.
- **`docs/adr/`**: read ADRs that touch the area you're about to work in. In multi-context
  projects, also check `src/<context>/docs/adr/` for context-scoped decisions.

When you work in AgentKit on a project, read these files under `cases/<project>/`.

If any of these files don't exist, **proceed silently**. Don't flag their absence; don't
suggest creating them upfront. The `/domain-modeling` skill (reached via `/grill-with-docs`
and `/improve-codebase-architecture`) creates them lazily when terms or decisions actually
get resolved.

## File structure

Shown inside one project repository.

Single-context project (most projects):

```
/
├── GLOSSARY.md
├── docs/adr/
│   ├── 0001-event-sourced-orders.md
│   └── 0002-postgres-for-write-model.md
└── src/
```

Multi-context project (presence of `GLOSSARY-MAP.md` at the root):

```
/
├── GLOSSARY-MAP.md
├── docs/adr/                          ← system-wide decisions
└── src/
    ├── ordering/
    │   ├── GLOSSARY.md
    │   └── docs/adr/                  ← context-specific decisions
    └── billing/
        ├── GLOSSARY.md
        └── docs/adr/
```

## Meta-repository map

AgentKit's root `GLOSSARY-MAP.md` lists contexts. Each context is one project under `cases/`.
Each entry links to that project's `GLOSSARY.md`. Read `GLOSSARY-MAP.md` to find the project
that owns a term. Then read that project's glossary. The meta-repository has no ADR directory;
project decisions live in the project's own `docs/adr/`.

## Use the glossary's vocabulary

When your output names a domain concept (in an issue title, a refactor proposal, a hypothesis,
a test name), use the term as defined in `GLOSSARY.md`. Don't drift to synonyms the glossary
explicitly avoids.

If the concept you need isn't in the glossary yet, that's a signal: either you're inventing
language the project doesn't use (reconsider) or there's a real gap (note it for
`/domain-modeling`).

## Flag ADR conflicts

If your output contradicts an existing ADR, surface it explicitly rather than silently
overriding:

> _Contradicts ADR-0007 (event-sourced orders), but worth reopening because…_
