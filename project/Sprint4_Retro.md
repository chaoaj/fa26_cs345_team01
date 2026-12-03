https://farmos.org/# Sprint [N] Review and Retrospective

> **How to use this template:** Make a copy named for your sprint (for example `Sprint1Retro.md`). Replace every `[bracketed placeholder]` with your team's information. Delete the instruction lines (they start with ✏️) and the example at the end before you submit. Commit and push this file with your final code.

## Team and Sprint Information

| Field | Your answer |
| --- | --- |
| Team name | Team 1 |
| Team members | Caden VanValkenburg, Amaya Cranford, Yony Woube, Parker Giles, Angelina Yoha, Parash Khanal |
| Project | Tower Defense game |
| Sprint | Sprint 4 |
| Sprint dates | 2026-11-20 to 2026-12-04 |
| Scrum Master for this sprint | Amaya Cranford |
| Sprint Goal | We want to deliver the first playable core game loop by implementing enemy waves, troop attacks, collision logic, and loss conditions. By our demo day, a user should be able to select between visually distinct factions with unique troops and play through at least one complete wave. |

# Part 1: Sprint Review

At the Sprint Review you demonstrate your product to the stakeholder (your instructor). The version you demonstrate must be committed and pushed to GitHub, and it must be identical to what is running at your production URL.

## 1.1 Product Increment

✏️ *When your product is "ready" (see the checklist in 1.2), record the commit you will demonstrate.*

✏️ *To find the commit ID:*
- *In GitHub Desktop, open the **History** tab, select your latest commit, and copy its ID (right-click the commit and choose **Copy SHA**).*
- *On GitHub.com, go to your repository, select **Commits**, and use the copy button next to the commit.*
- *From a terminal in your repository, run `git rev-parse HEAD`.*

| Field | Your answer |
| --- | --- |
| Commit ID of the demonstrated product | [Full commit ID, for example 3f2a9c1e...] |
| Link to the commit on GitHub | [https://github.com/OWNER/REPO/commit/COMMIT-ID] |
| Production URL | [https://chaoaj.github.io/REPO/] |
| Team member giving the demo | Amaya Cranford |

## 1.2 "Ready for Review" Checklist

✏️ *Change `[ ]` to `[x]` for each item that is true. Do not demo until every box is checked.*

- [ ] All of our tasks are marked done in GitHub Projects
- [ ] All of our Sprint Backlog Items meet their acceptance criteria
- [ ] All of our code is committed and pushed to GitHub
- [ ] The production URL loads the same version we will demonstrate (we refreshed it after the last push)
- [ ] The commit ID above matches the commit we are demonstrating
- [ ] Our demo person has the product loaded and ready to go

## 1.3 Sprint Backlog Results

✏️ *List every Sprint Backlog Item that was in the sprint when it started. For each one, say whether every acceptance criterion was met.*

| # | Sprint Backlog Item | GitHub issue | Story points | All acceptance criteria met? | Final status |
| --- | --- | --- | --- | --- | --- |
| 1 | Enemy Waves | #13 | 3pts | [Yes / No] | [Done / Not done] |
| 2 | End Option & Game Loss Condition | #14 | 2pts | Yes | Done |
| 3 | Create Faction Specific Troops and Squads | #17 | 3pts | Yes | Done |
| 4 | Implement Collisions and Pathfinding | #19 | 3pts | Yes | Done |
| 5 | Implement Troop Targeting and Attacks | #24 | 4pts | Yes | Done |
| 6 | Faction and Screen Customization | #27 | 4pts | Yes | Done |
| | **Totals** | | **[planned pts]** | | **[completed pts] completed** |

### Items Not Completed

✏️ *For each item that is not done, explain which acceptance criteria were not met and why. Write "None" if every item was completed.*

[None / Item, unmet criteria, and reason]

## 1.4 Sprint Scope

✏️ *Your sprint should be identical to what you started with. Adding, removing, or editing Sprint Backlog Items during the sprint is not proper Scrum practice.*

**Did the Sprint Backlog stay the same as it was at Sprint Planning?** [Yes / No]

[If No, list every item that was added, removed, or edited, and explain why.]

## 1.5 Sprint Goal

**Did we meet our Sprint Goal?** [Yes / Partly / No]

[Explain in one or two sentences, pointing to what you demonstrated.]

## 1.6 Known Bugs

✏️ *List any bugs you know about in the demonstrated version. Mark any that stop the product from working (a "show-stopper"). Write "None known" if there are none.*

| Bug | Show-stopper? | GitHub issue |
| --- | --- | --- |
| [Describe the bug] | [Yes / No] | [#issue or "not yet filed"] |

# Part 2: Sprint Retrospective

## 2.1 Close Out the Sprint in GitHub Projects

✏️ *Do these steps before your retrospective meeting.*

- [ ] Every task we completed is marked done
- [ ] Every completed Sprint Backlog Item is moved to the **Done** (Closed) column, and its issue is closed
- [ ] Every unfinished item is left open with a comment explaining what is left
- [ ] The sprint is finished in GitHub Projects

## 2.2 Retrospective: More Of, Less Of, Same As

✏️ *Hold your retrospective meeting as a team. List two or three things in each category.*

### More Of

✏️ *Things we would like to do more often in future sprints.*

- [Item]
- [Item]
- [Item]

### Less Of

✏️ *Things we would like to do less often in future sprints.*

- [Item]
- [Item]
- [Item]

### Same As

✏️ *Things we are already doing well and want to keep doing.*

- [Item]
- [Item]
- [Item]

## 2.3 Team Summary

✏️ *In a few sentences, describe honestly how the team thinks the sprint went, beyond what is in the retrospective. Include what went well and any trouble you had. You will not lose points for reporting problems.*

[Team summary]

## 2.4 Retrospective Meeting Record

| Field | Your answer |
| --- | --- |
| Date of retrospective meeting | [YYYY-MM-DD] |
| Team members present | [Names] |

# Part 3: Self-Check Before Submitting

✏️ *These questions match how the sprint will be graded. Answer each one honestly.*

| Grading question | Our answer |
| --- | --- |
| Is our sprint identical to what we started with? | [Yes / No] |
| Did we complete our tasks? | [Yes / Partly / No] |
| Did we complete our backlog items, as shown by their acceptance criteria? | [Yes / Partly / No] |
| Did we meet our Sprint Goal? | [Yes / Partly / No] |
| Is our code committed and pushed? | [Yes / No] |
| Is our code free of large show-stopper bugs? | [Yes / No] |
| Did we write a reasonable retrospective (2–3 items in each category)? | [Yes / No] |
| Did we write a thoughtful summary of our sprint? | [Yes / No] |

## Example Retrospective (delete before submitting)

### More Of

- Regular meetings
- Being on time

### Less Of

- Coding after midnight
- Debug statements left in committed code

### Same As

- Respectful communication
- Donuts

**ScrumMaster:** Diana Prince

**Commit ID:** 3f2a9c1e7b4d5a6f8e9c0b1a2d3e4f5a6b7c8d9e

**Team summary:** We finished three of our four backlog items and met our Sprint Goal of a playable board. The scoreboard item slipped because we underestimated how long the HTML layout would take, and two of us were out sick midweek. Next sprint we will break large items into smaller tasks and check progress at a mid-sprint meeting.
