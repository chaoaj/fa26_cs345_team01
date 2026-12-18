# Sprint 6 Plan

## Team and Sprint Information

| Field | Your answer |
| --- | --- |
| Team name | Team 1 |
| Team members |Amaya Cranford, Angelina Yoha, Yony Woube, Caden Cole VanValkenburg , Parker Giles, Parash Khanal|
| Project | Stronghold |
| Sprint | Sprint 6 |
| Sprint start date | 2026-12-12 |
| Sprint end date (demo day) | 2026-12-18 |
| GitHub Projects link | https://github.com/users/chaoaj/projects/5/views/1  |

## 1. Sprint Goal

**Sprint Goal:**

We want to finish the features carried over from Sprint 5 and let players leave a battle whenever they want. By the final presentation, a user should be able to hear music and sound effects, upgrade their troops during a battle, and exit a battle back to the start screen.

### 1.1 Value to Stakeholders

Players get a more complete game. Sound makes it more engaging, upgrades give them more choices during a battle, and the Exit Game option means they no longer have to win or lose a battle just to stop playing. The instructor gets a finished, stable build to demo at the final presentation.

### 2. GitHub Projects Setup Checklist

- [x] Created a new Sprint (iteration) named "Sprint 6" in GitHub Projects
- [x] Moved every Sprint Backlog Item into Sprint 6
- [x] Every Sprint Backlog Item has a story-point estimate
- [x] Every Sprint Backlog Item has acceptance criteria
- [x] Every Sprint Backlog Item has tasks with hour estimates and assigned team members, listed in the item's comments
- [x] **Started the sprint:** set every Sprint Backlog Item to **In Progress**

## 3. Sprint Backlog Summary

| # | Sprint Backlog Item (user story) | Story points | GitHub issue |
| --- | --- | --- | --- |
| 1 | As a User, I want to hear music in the background, and hear sound feedback when things happen in the game. (carried over from Sprint 5) | 3 | #26 |
| 2 | As a User, I want to upgrade my troops on the map. (carried over from Sprint 5) | 2 | #29 |
| 3 | As a user, I want to leave a battle partway through and go back to the start screen, so I don't have to win or lose to stop playing. | 2 | #34 |
| | **Total story points** | **7** | |

## 4. Work Distribution

| Team member | Tasks assigned (count) | Total hours |
| --- | --- | --- |
| Amaya Cranford | 2 | 1 hr |
| Angelina Yoha | 3 | 3.5 hrs |
| Yony Woube | 0 | 0 hrs |
| Caden Cole VanValkenburg | 0 | 0 hrs |
| Parker Giles | 2 | 5 hrs |
| Parash Khanal | 3 | 1 hr |
| **Team total** | **10** | **10.5 hrs** |

**Is the work split fairly?** No. There were not many items to claim during this short final sprint, and two of the three were carried over from Sprint 5 by the people who started them. Amaya and Parash split Exit Game. The rest of the team spent the sprint on polish and balance (title screen, back buttons, difficulty multiplier, troop behavior) and on preparing the final presentation.

## ============================================================================

### Item 1: BGM/SFX

**User story:** As a User, I want to hear music in the background, and hear sound feedback when things happen in the game.

**Story points:** 3

**GitHub issue:** #26

**Acceptance criteria:**

1. Music plays in the background, different songs for menu and battle, quieter when paused
2. Sound feedback when hovering/clicking UI elements
3. Sound effects when troops take damage

**Tasks:**

| Task | Estimate (hours) | Assigned to |
| --- | --- | --- |
| Create sound effects and music tracks | 4 | Parker Giles |
| Implement music/sounds properly playing in the game | 1 | Parker Giles |
| **Total for this item** | **5** | |

### Item 2: Implement upgrades

**User story:** As a User, I want to upgrade my troops on the map

**Story points:** 2

**GitHub issue:** #29

**Acceptance criteria:**

1. Upgrades are added that buff troops on the map
2. Upgrades are selectable in the bottom bar
3. Upgrades are faction/unit specific

**Tasks:**

| Task | Estimate (hours) | Assigned to |
| --- | --- | --- |
| Implement an Upgrade class | 2 | Angelina Yoha |
| Define upgrades in defs.js, tie to factions/squad | 1 | Angelina Yoha |
| Make upgrades selectable in bottom bar | 0.5 | Angelina Yoha |
| **Total for this item** | **3.5** | |

### Item 3: Exit Game

**User story:** As a user, I want to leave a battle partway through and go back to the start screen, so I don't have to win or lose to stop playing.

**Story points:** 2

**GitHub issue:** #34

**Acceptance criteria:**

1. The Settings tab in the battle screen has an Exit Game option
2. Choosing it asks me to confirm before I leave, so I don't exit by accident
3. Confirming forfeits the battle and shows the game loss screen, which has an Exit button to the start screen; cancelling returns me to the battle where I left off
4. The game is paused while the confirmation is open
5. It works with the keyboard as well as the mouse (number key in the Settings tab, C to click)

**Tasks:**

| Task | Estimate (hours) | Assigned to |
| --- | --- | --- |
| Add an Exit Game option to the Settings tab in the battle UI | 0.5 | Parash Khanal |
| Reuse the continue popup as the confirmation (it already pauses the game) and add the warning that leaving forfeits Victory Points | 0.75 | Amaya Cranford |
| Forfeiting from the popup goes to the game loss screen; Cancel resumes the battle | 0.25 | Amaya Cranford |
| Add keyboard controls for the option (number key, C to click) and update the controls list | 0.25 | Parash Khanal |
| Test exiting and cancelling with both mouse and keyboard | 0.25 | Parash Khanal |
| **Total for this item** | **2** | |

The continue popup itself was built in Sprint 4 (Yony Woube, Caden Cole VanValkenburg). In this sprint Amaya added the Victory Points warning to it and made forfeiting go to the game loss screen, so Exit Game reuses that popup instead of adding a new one.
