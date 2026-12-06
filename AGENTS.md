# AgentKit

AgentKit is the meta-repository for agent tooling. It holds shared skills, shared rules, and
the development pipeline. Each project is a separate Git repository in `cases/`.

## Layout

| Path               | Holds                                                         |
| ------------------ | ------------------------------------------------------------- |
| `AGENTS.md`        | Shared rules.                                                 |
| `.agents/skills/`  | Shared skills, one directory per skill with a `SKILL.md`.     |
| `docs/agents/`     | Shared settings: issue tracker, triage labels, domain docs.   |
| `GLOSSARY-MAP.md`  | Map of project glossaries.                                    |
| `cases/<project>/` | One project repository.                                       |

Do not commit project files into AgentKit. Add a project as a submodule, or ignore its
directory.

## Working modes

- **Meta-repository mode.** The working directory is AgentKit. Shared rules and skills load.
  Use this mode to change shared assets and to work across projects.
- **Project mode.** The working directory is a project repository. That repository is the Git
  root, so AgentKit's `AGENTS.md` and `.agents/skills/` do not load. The project's own
  `AGENTS.md` and `.agents/skills/` load.

A project's `AGENTS.md` must stand alone: it carries every rule that project needs, including
copies of shared rules.

From AgentKit, a read, write, or edit under `cases/<project>/` loads that project's
`AGENTS.md`. Its skills stay inactive, because DSH loads skills from the Git root only.
Switch to the project repository to use them.

## Shared assets

A shared asset is a skill, a rule, or a setting.

| Type                          | Lives in                            |
| ----------------------------- | ----------------------------------- |
| Skill                         | `.agents/skills/<kebab-name>/SKILL.md` |
| Rule                          | `AGENTS.md`                         |
| Setting or tracker configuration | `docs/agents/`                   |

Follow `writing-for-agents` to write a new skill.

1. Author the asset in AgentKit. Copy it into each project that needs it: the whole
   `.agents/skills/<name>/` directory, or the file under `docs/agents/`.
2. Change a generic asset in AgentKit. Copy it again into every project that uses it.
3. Keep a project-only adaptation inside that project.

## Skills and pipeline

`ask-matt` is the router. Read `.agents/skills/ask-matt/SKILL.md` before you pick a skill or
a flow.

## Pull requests

The repo owner (a human) approves and merges pull requests. An agent opens the pull request
and stops there. Only an explicit comment from the owner approves a pull request.

## Agent skills

### Issue tracker

AgentKit tracks its issues in `borovvkovv/AgentKit`. Each project tracks its own. See
`docs/agents/issue-tracker.md`.

### Triage labels

Five canonical triage roles with default label strings. See `docs/agents/triage-labels.md`.

### Domain docs

Before you explore a project's codebase, read `docs/agents/domain.md`.
