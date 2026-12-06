# PR merge gate

A Host-only DSH bundle. It watches the `tools/pre-execute` waterfall and returns `ask` for
`bash` and `pwsh` commands that match `gh pr merge` or `git push`. DSH then prompts for user
approval before running the command.

The patterns are hardcoded in `index.js`. The gate only matches the shell tools (`bash`,
`pwsh`) and is a heuristic on the command string, so scripts and indirect invocations can
bypass it. Use GitHub branch protection as the authoritative backstop.

The prompt reaches the user only when the session's approval policy is `ask` (for example the
`workspace-write` preset), not `never`.
