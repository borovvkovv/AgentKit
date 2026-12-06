# Implementation

Implementer rules for `/implement` and `/implement-spec`. This file is the single source for the branch, commit, review, pull request, and merge discipline. The two skills point here.

## Start

Start when the owner's command names the issue number.

## Branch and commits

Work on a branch cut from `main`. Put the issue number in every commit message.
Done when the branch diverges from `main` and every commit carries the number.

## Review

Commit before review. Review the diff against `main` as the fixed point.
Fix every confirmed finding, then re-review the touched places.
Done when the re-review finds nothing new.

## Pull request

Open one pull request per ticket under `/implement`, and one pull request for the whole spec under `/implement-spec`.
Write the body with the `pr` skill, then add a section listing what the review found.

## Decisions

Return to the owner with a question before taking a new substantial decision.

## Merge and close

Merge only after the owner's explicit approval.
After the merge, close the tickets in the tracker, then delete the branches and worktrees you created.
