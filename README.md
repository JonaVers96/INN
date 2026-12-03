# Live Your Life

A classroom game about personal finance. Players join a supervised session, make life and career choices over several phases, and see how those choices affect their financial situation by age 30.

* **Live Environment:** [tellerj.be](https://tellerj.be)
* **Local Documentation:** See [docs/](docs/) for additional technical guides.

---

## Team

Team 4 of the Innovatieproject (HOGENT).

| Name | Role |
|---|---|
| Elisabeth De Gusseme | Product Owner |
| Jonas Verstraeten | Scrum Master |
| Robin Paelinck | DevOps |
| Stijn Denoo | QA lead |

---

## Players

1. Open `/home`.
2. Enter the **room code** provided by the supervisor.
3. Enter your **name** and select your **table number**.
4. Join the session and wait in the waiting room until the supervisor starts the game.
5. Once the game has started, table selection is locked.
6. Players who arrive late can still join with the room code and are assigned a character straight away.
7. If you leave and re-enter your table, you can continue where you left off. A warning appears before you refresh the page during the game.
8. The game is shown in the language the supervisor selected (Dutch, English or French). `/game` cannot be opened directly without a room.

## Supervisor

1. Navigate to `/supervisor`.
2. Enter the supervisor PIN (configured through the `SUPERVISOR_PIN` environment variable).
3. Create a room and share the generated room code with the players.
4. Monitor the waiting room in real time as players join (supports full classroom groups of 25 players).
5. When everyone is ready, **start the game**. The dashboard stays in sync in real time via SignalR and shows each player's table, current phase and key amounts (monthly budget and balance per phase).
6. Use the settings menu (top left) to add an extra table, switch off the input checks (so players can continue even with incorrect calculations), change the players' language, or close the room.
7. When players finish, the **Game Complete** screen gives an overview with statistics, so the results can be discussed with the class.

## Game Flow

1. **Waiting Room:** Character assignment and team/table setup.
2. **Student Phase:** Initial education and lifestyle choices.
3. **Career Phase 1:** First job selection, salary, and extralegal benefits.
4. **Calculation Phase 1:** Calculating monthly income, expenses, and insurance.
5. **Career Phase 2:** Career progression, family situation, and life events (three randomly offered event cards, dice rolls).
6. **Budget Allocation:** Distributing remaining monthly budget across savings accounts and investment funds.
7. **Calculation Phase 2:** Final financial balance at age 30.
8. **Game Complete:** Summary screen with clear final amounts for the players and a statistics overview for the supervisor.

---

## Local Setup & Environment Variables

1. Clone this repository (`INN-04`).
2. For Docker Compose, create a `.env` file in the root folder:
   ```env
   POSTGRES_PASSWORD=your_secure_password
   ```
3. To run the app locally without Docker, follow the guide in [docs/](docs/).

## Code Quality

The project is connected to [Sigrid](https://sigrid-says.com) for code quality feedback. Pull requests receive Sigrid feedback as a comment. Setup details are in the [Sigrid GitHub Actions documentation](https://docs.sigrid-says.com/sigridci-integration/github-actions.html).

## Definition of Done (DoD)

A user story, feature, or bug fix is only considered **Done** when all of the following criteria are met:

1. **Dedicated Branch:** Developed on a dedicated feature/fix branch linked to a GitHub issue.
2. **Code Quality & Tests:** Unit tests pass, CI pipelines are green, and Sigrid quality checks show no major regressions.
3. **Integration (`dev`):** Merged into the `dev` branch and verified in a shared testing environment.
4. **Peer Review & Release (`main`):** Reviewed and approved by at least one team member via Pull Request, and merged into `main`.
5. **Acceptance:** Verified against the acceptance criteria and ready for demo/deployment.

## Delivered per sprint

| Sprint | Delivered |
|---|---|
| 3 | Input checks can be switched off · Dutch, English and French · Settings menu on the supervisor dashboard · Warning before refreshing · Amounts per player on the dashboard · Late joining fixed · End screen with statistics overview · Event cards offered at random |
| 4 | Real-time synchronisation of the supervisor dashboard · Re-entering a table restored (continue functionality) · Inflation table corrected · Readable and consistent number notation · Clearer amounts and flexible Game Complete screen · Direct access to `/game` without a room blocked · Translation fixes · HOGENT logo |

## Project Context & Handover

* **Live Demo:** [tellerj.be](https://tellerj.be)
* **Game Flow:** Waiting Room → Student Phase → Career Phase 1 → Calculation Phase 1 → Career Phase 2 → Budget Allocation (Accounts & Funds) → Calculation Phase 2 → Game Complete & Supervisor Overview.
* **Product Backlog:** Remaining feature requests from client workshops (such as teacher-controlled phase stops and character-based result comparisons) are documented as issues on the GitHub Project Board for the next development team.
* **Clients / Domain Experts:** Sven D'Hondt & Ineke De Vleeschouwer (Economics lecturers & creators of the original board game).
