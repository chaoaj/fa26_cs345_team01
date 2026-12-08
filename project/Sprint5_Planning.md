# Sprint 4 Plan


## Team and Sprint Information

| Field | Your answer |
| --- | --- |
| Team name | Team 1 |
| Team members | Amaya Cranford, Angelina Yoha, Yony Woube, Caden Cole VanValkenburg , Parker Giles, Parash Khanal|
| Project | Tower Defense Game |
| Sprint | Sprint 5 |
| Sprint start date | 2026-12-05 |
| Sprint end date (demo day) | 2026-12-09 |
| GitHub Projects link | https://github.com/users/chaoaj/projects/5/views/1 |

## 1. Sprint Goal

**Sprint Goal:**

We want to deliver the first playable core game loop by implementing enemy waves, troop attacks, collision logic, and loss conditions. By our demo day, a user should be able to select between visually distinct factions with unique troops and play through at least one complete wave.

### 1.1 Value to Stakeholders

Players/users benefit from this goal by being able to interact and actually play the game rather than a simple view/placement of troops. The stakeholder will receive a playable demo to show that each individual system works together to create the game.

### 2. GitHub Projects Setup Checklist

- [x] Created a new Sprint (iteration) named "Sprint 5" in GitHub Projects
- [x] Moved every Sprint Backlog Item into Sprint 5
- [ ] Every Sprint Backlog Item has a story-point estimate
- [x] Every Sprint Backlog Item has acceptance criteria
- [ ] Every Sprint Backlog Item has tasks with hour estimates and assigned team members, listed in the item's comments
- [x] **Started the sprint:** set every Sprint Backlog Item to **In Progress**

## 3. Sprint Backlog Summary

| # | Sprint Backlog Item (user story) | Story points | GitHub issue |
| --- | --- | --- | --- |
| 1 | As a user who can't use a mouse, I want to move a cursor with the arrow keys so I can point at anything on the screen | 3 | #30 |
| 2 | As a user who can't use a mouse, I want to click with the keyboard so I can place troops, select squads and press buttons | 2 | #31 |
| 3 | As a User, I want to feel like my victories and loss matter | 2 | #18 |
| 4 | As a User, I my game ui to be consistent and understandable | 3 | #22 |
| 5 | As a User, I want to hear music in the background, and hear sound feedback when things happen in the game. | 3 | #26 |
| 6 | As a User, I want to have special faction-unique abilities | 2 | #28 |
| 7 | As a User, I want to upgrade my troops on the map | 2 | #29 |
| 8 | As a User, I want to see every keyboard control in one place so I know how to play without a mouse | 1 | #33 |
| 9 | As a User, I want to select troops, upgrades and abilities with the number keys and switch between tabs with the keyboard | 2 | #32 |
| | **Total story points** | **20** | |

## 4. Work Distribution

| Team member | Tasks assigned (count) | Total hours |
| --- | --- | --- |
| Amaya Cranford | 3 | 3.5 hrs |
| Angelina Yoha | 3 | 2.5 hrs |
| Yony Woube | 5 | 5 hrs |
| Caden Cole VanValkenburg | 5 | 3.6 hrs |
| Parker Giles | 2 | 5 hrs |
| Parash Khanal | 8 | 5.5 hrs |
| **Team total** | **26** | **25.1 hrs** |

**Is the work split fairly?** No, the work is split fairly at the moment but there are still some items yet to be claimed.

## ============================================================================

### Item 1: Arrow-key virtual cursor

**User story:** As a user who can't use a mouse, I want to move a cursor with the arrow keys so I can point at anything on the screen.

**Story points:** 3

**GitHub issue:** #30

**Acceptance criteria:**

1. Arrow keys move an on-screen cursor, and holding Shift moves it faster
2. The cursor stays inside the game screen and works on every screen (menus, progression, battle)
3. Hovering with the keyboard cursor highlights buttons and cards the same way the mouse does
4. Moving the real mouse switches back to mouse control

**Tasks:**

| Task | Estimate (hours) | Assigned to |
| --- | --- | --- |
| Create a virtual cursor that moves with the arrow keys and stays on screen | 1 | Parash Khanal |
| Make the game use the virtual cursor's position instead of the mouse's when it's active, in sketch.js | 1 | Parash Khanal |
| Draw a visible cursor icon for keyboard mode | 1 | Parash Khanal |
| Switch between keyboard and mouse mode automatically | 0.5 | Parash Khanal |
| **Total for this item** | **3.5** | |

### Item 2: Keyboard click (Enter / right-click key)

**User story:** As a user who can't use a mouse, I want to click with the keyboard so I can place troops, select squads and press buttons

**Story points:** 2

**GitHub issue:** #31

**Acceptance criteria:**

1. C acts as a left click at the cursor's position
2. V acts as a right click, to move the selected squad
3. A full battle can be played without the mouse: placing troops, selecting and moving squads, using abilities

**Tasks:**

| Task | Estimate (hours) | Assigned to |
| --- | --- | --- |
| Make Enter trigger the current screen's click actions at the cursor's position | 0.5 | Parash Khanal |
| Add the right-click key and connect it to squad movement | 0.5 | Parash Khanal |
| Replace the places that read the real mouse directly (in basicGameBg.js) with a shared helper | 0.5 | Parash Khanal |
| Play a full battle using only the keyboard | 0.5 | Parash Khanal |
| **Total for this item** | **2** | |

### Item 3: Implement progression between battles

**User story:** As a User, I want to feel like my victories and losses matter

**Story points:** 3

**GitHub issue:** #18

**Acceptance criteria:**

1. There is some form of upgrades system or campaign between siege battles
2. Victories earn me some form of upgrade points/progression on the campaign
3. Losses do not gain me anything

**Tasks:**

| Task | Estimate (hours) | Assigned to |
| --- | --- | --- |
| Create progression | 1 | Caden Cole VanValkenburg |
| Winning/losing a battle affects progression | 1 | Caden Cole VanValkenburg |
| **Total for this item** | **2** | |

### Item 4: Unify UI styles

**User story:** As a User, I my game ui to be consistent and understandable

**Story points:** 3

**GitHub issue:** #22

**Acceptance criteria:**

1. All UI elements follow same set of styles

**Tasks:**

| Task | Estimate (hours) | Assigned to |
| --- | --- | --- |
| Fonts and button styles match across all screens | 0.5 | Amaya Cranford |
| Game loss/victory screen adjusted to game style | 0.5 | Amaya Cranford |
| New troops/enemies consistent with previous art style | 2 | Amaya Cranford |
| **Total for this item** | **3.5** | |

### Item 5: BGM/SFX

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

### Item 6: Implement abilities

**User story:** As a User, I want to have special faction-unique abilities

**Story points:** 2

**GitHub issue:** #28

**Acceptance criteria:**

1. Abilities are added that heal/spawn/damage/buff troops on the map
2. Abilities are selectable in the bottom bar
3. Abilities are faction specific

**Tasks:**

| Task | Estimate (hours) | Assigned to |
| --- | --- | --- |
| Implement a Ability class | 1 | Caden Cole VanValkenburg |
| Define abilities in defs.js, tie to factions | X | Unassigned |
| Make abilities selectable in bottom bar | 0.1 | Caden Cole VanValkenburg |
| Abilities have an impact when placed on the map | 0.5 | Caden Cole VanValkenburg|
| **Total for this item** | **?** | |

### Item 7: Implement upgrades

**User story:** As a User, I want to upgrade my troops on the map

**Story points:** 2

**GitHub issue:** #29

**Acceptance criteria:**

1. Upgrades are added buff troops on the map
2. Upgrades are selectable in the bottom bar
3. Upgrades are faction/unit specific

**Tasks:**

| Task | Estimate (hours) | Assigned to |
| --- | --- | --- |
| Implement an Upgrade class | 1 | Angelina Yoha |
| Define upgrades in defs.js, tie to factions/squad | 1 | Angelina Yoha |
| Make upgrades selectable in bottom bar | 0.5 | Angelina Yoha |
| **Total for this item** | **2.5** | |

### Item 8: Controls list in Options screen

**User story:** As a user, I want to see every keyboard control in one place so I know how to play without a mouse

**Story points:** 1

**GitHub issue:** #33

**Acceptance criteria:**

1. The Options screen lists every keyboard control
2. The list matches the controls in the game

**Tasks:**

| Task | Estimate (hours) | Assigned to |
| --- | --- | --- |
| Add a controls list to the Options screen | X | Unassigned |
| **Total for this item** | **?** | |

### Item 9: Number-key selection and Tab cycling

**User story:** As a user, I want to select troops, upgrades and abilities with the number keys and switch between tabs with the keyboard

**Story points:** 2

**GitHub issue:** #32

**Acceptance criteria:** 

1. Keys 1–0 select the matching card on the current tab (Troops, Upgrades or Abilities)
2. Tab goes to the next tab and Shift+Tab goes to the previous one
3. Each card shows its number key, and the tab bar shows a Tab hint
4. Upgrades selected with a number key can be applied with Enter

**Tasks:**

| Task | Estimate (hours) | Assigned to |
| --- | --- | --- |
| Add Shift+Tab to go back a tab | X | Unassigned |
| Draw the number key on each card and a Tab hint on the tab bar | X | Unassigned |
| Fix upgrade selection by number key, which currently runs the same code as troop selection | X | Unassigned |
| **Total for this item** | **?** | |

