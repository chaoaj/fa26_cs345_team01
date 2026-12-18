# Sprint 6 Review and Retrospective

## Team and Sprint Information

| Field | Your answer |
| --- | --- |
| Team name | Team 1 |
| Team members | Amaya Cranford, Angelina Yoha, Yony Woube, Caden Cole VanValkenburg, Parker Giles, Parash Khanal |
| Project | Stronghold |
| Sprint | Sprint 6 |
| Sprint dates | 2026-12-12 to 2026-12-18 |
| Scrum Master for this sprint | Parash Khanal |
| Sprint Goal (copied exactly from our Sprint Plan) | We want to finish the features carried over from Sprint 5 and let players leave a battle whenever they want. By the final presentation, a user should be able to hear music and sound effects, upgrade their troops during a battle, and exit a battle back to the start screen. |

# Part 1: Sprint Review

At the Sprint Review you demonstrate your product to the stakeholder (your instructor). The version you demonstrate must be committed and pushed to GitHub, and it must be identical to what is running at your production URL.

## 1.1 Product Increment

| Field | Your answer |
| --- | --- |
| Commit ID of the demonstrated product | 9dc8d4b1410193dc69a88a5b4713dd8d0bade883 |
| Link to the commit on GitHub | https://github.com/chaoaj/fa26_cs345_team01/commit/9dc8d4b1410193dc69a88a5b4713dd8d0bade883 |
| Production URL | https://chaoaj.github.io/fa26_cs345_team01/ |
| Team member giving the demo | Entire team (final presentation): Amaya Cranford, Angelina Yoha, Yony Woube, Caden Cole VanValkenburg, Parker Giles, Parash Khanal |

## 1.2 "Ready for Review" Checklist

- [x] All of our tasks are marked done in GitHub Projects
- [x] All of our Sprint Backlog Items meet their acceptance criteria
- [x] All of our code is committed and pushed to GitHub
- [x] The production URL loads the same version we will demonstrate (we refreshed it after the last push)
- [x] The commit ID above matches the commit we are demonstrating
- [x] Our demo person has the product loaded and ready to go

## 1.3 Sprint Backlog Results

| # | Sprint Backlog Item | GitHub issue | Story points | All acceptance criteria met? | Final status |
| --- | --- | --- | --- | --- | --- |
| 1 | BGM/SFX | #26 | 3pts | Yes | Done |
| 2 | Implement Upgrades | #29 | 2pts | Yes | Done |
| 3 | Exit Game | #34 | 2pts | Yes | Done |
| | **Totals** | | **7 pts** | | **7 pts completed** |

### Items Not Completed

None

**Note on Implement Upgrades (#29):** We delivered upgrades as buffs and abilities. Players pick faction-specific abilities from the Abilities tab in the bottom bar and use them on the map, such as Buff Squad for the Spiritbound. The progression tree also gives buffs to specific units. The separate Upgrades tab is still an empty placeholder.

**Note on BGM/SFX (#26):** UI sounds play when the player clicks, but not when they hover. We read "hovering/clicking" as either one, so we counted the criterion as met.

## 1.4 Sprint Scope

**Did the Sprint Backlog stay the same as it was at Sprint Planning?** Yes

The same three items were in the sprint from start to finish. We also did some small polish work that was not a backlog item, including a title on the start screen, back buttons, walking animation fixes, and Victory Points on the game summary.

## 1.5 Sprint Goal

**Did we meet our Sprint Goal?** Yes

A user can hear music and sound effects, strengthen their troops with buffs and abilities, and exit a battle from the Settings tab, which goes to the game loss screen and then back to the start screen.

## 1.6 Known Bugs

| Bug | Show-stopper? | GitHub issue |
| --- | --- | --- |
| The Upgrades tab in the battle screen is an empty placeholder (upgrades are in the Abilities tab and progression tree) | No | not yet filed |
| Clicking or pressing a number key in the Upgrades tab selects a squad from the Troops tab, even though no card is shown | No | not yet filed |

# Part 2: Sprint Retrospective

## 2.1 Close Out the Sprint in GitHub Projects

- [x] Every task we completed is marked done
- [x] Every completed Sprint Backlog Item is moved to the **Done** (Closed) column, and its issue is closed
- [x] Every unfinished item is left open with a comment explaining what is left
- [x] The sprint is finished in GitHub Projects

## 2.2 Retrospective: More Of, Less Of, Same As

### More Of

- Checking each acceptance criterion in the production version before closing an issue
- Finishing and pushing work earlier, so there is time to test it together
- Checking in on carried-over items in the middle of the sprint

### Less Of

- Pushing big features the night before the demo
- Carrying unfinished items over from one sprint to the next
- Uneven work distribution

### Same As

- Keeping the Sprint Backlog the same once the sprint starts
- Building on each other's work (Exit Game reused the continue popup from Sprint 4)
- Polishing the game beyond the backlog items

**Scrum Master: Parash Khanal**

## 2.3 Team Summary

This was a short final sprint with only three items, and two of them were carried over from Sprint 5. We finished all three. The game now has music for the menu, battle, pause, victory, and loss screens, along with sound effects, and players can leave a battle without having to win or lose it. We also got some polish in, like the title screen and back buttons. Upgrades ended up as buffs and abilities instead of having their own tab, so the Upgrades tab still needs to be filled in or removed. Our audio and Exit Game work was also pushed around midnight before demo day, which left little time to test it as a team. The work was not split evenly either, since there were not many items to claim. Unlike last sprint, we did keep our backlog the same the whole way through.

## 2.4 Retrospective Meeting Record

| Field | Your answer |
| --- | --- |
| Date of retrospective meeting | 2026-12-18 |
| Team members present | Amaya Cranford, Angelina Yoha, Yony Woube, Caden Cole VanValkenburg, Parker Giles, Parash Khanal |

# Part 3: Self-Check Before Submitting

| Grading question | Our answer |
| --- | --- |
| Is our sprint identical to what we started with? | Yes |
| Did we complete our tasks? | Yes |
| Did we complete our backlog items, as shown by their acceptance criteria? | Yes |
| Did we meet our Sprint Goal? | Yes |
| Is our code committed and pushed? | Yes |
| Is our code free of large show-stopper bugs? | Yes |
| Did we write a reasonable retrospective (2–3 items in each category)? | Yes |
| Did we write a thoughtful summary of our sprint? | Yes |
