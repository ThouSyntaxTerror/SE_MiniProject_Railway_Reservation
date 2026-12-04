# User stories — Team E15

The product backlog of the Railway Reservation System written as user stories. Each of the 19
backlog items (GitHub issues #1–#19) is stated from the point of view of the person who benefits,
in the form *As a ⟨role⟩, I want ⟨goal⟩, so that ⟨benefit⟩*, with acceptance criteria in
*Given / When / Then* form. Story points, sprint and assignee are the ones on the issue
(`SP n` label, Sprint milestone). Prepared by Muhammad Affan Dumba (PES1UG24CS280) from the SRS
v1.1 and the issues; the requirement each story implements is named so the two stay traceable.

**Documented retrospectively on 4 December 2026.** The 19 backlog items were created on 11 October
2026 as requirement statements ("The system shall …") and closed on 19 November 2026; they were not
written as user stories at the time. After the TA's feedback that the project had no user stories,
each item was rewritten here as a user story with acceptance criteria. The criteria describe the
system as it is on 4 December 2026 and were checked against the code and tests. Where a criterion
depends on behaviour added after 19 November it is marked *(since PR #n)*, so this document does not
claim that behaviour existed when the issue was closed.

## Roles

| Role | Who | Source |
|---|---|---|
| Passenger | A traveller with an account who searches, books and cancels | SRS §2.3 user class |
| Visitor | A prospective passenger who has not registered yet | FR-01 (registration happens before the passenger class applies) |
| Administrator | Railway staff who maintain trips and capacity and review the audit trail | SRS §2.3 user class |
| Operator | The team that runs the service and answers for its reliability | NFR-04 (not an SRS user class; used only for the recovery story) |

## Epics

| Epic | Stories | Points |
|---|---|---|
| E1 Account and access | US-01, US-02, US-08, US-09, US-12, US-13 | 25 |
| E2 Find a train | US-03, US-04, US-14 | 14 |
| E3 Book and manage tickets | US-05, US-06, US-10, US-15, US-16 | 21 |
| E4 Administration and audit | US-07, US-11 | 10 |
| E5 Reliable and accessible service | US-17, US-18, US-19 | 6 |
| **Total** | **19 stories** | **76** |

## Backlog summary

Ordered by sprint, then by priority. Priority uses MoSCoW: every functional and security story is
a **Must** (the SRS marks them mandatory); performance and recovery are **Must** because the SRS
gives them numeric limits; accessibility and compatibility are **Should**.

| Story | Issue | Requirement | Points | Sprint | Priority | Assignee |
|---|---|---|---|---|---|---|
| US-01 Register an account | #1 | FR-01 | 5 | 1 | Must | Mohit |
| US-02 Sign in | #2 | FR-02 | 3 | 1 | Must | Mohit |
| US-03 Search for trains | #3 | FR-03 | 8 | 1 | Must | Mohit |
| US-05 Book a seat | #5 | FR-05 | 5 | 1 | Must | Affan |
| US-06 See my bookings | #6 | FR-06 | 3 | 1 | Must | Mohit |
| US-07 Audit trail | #7 | FR-09 | 5 | 1 | Must | Atharv |
| US-08 Passwords stored safely | #8 | SEC-02 | 2 | 1 | Must | Atharv |
| US-09 Secure session | #9 | SEC-03 | 5 | 1 | Must | Atharv |
| US-10 Cancel a booking | #10 | FR-07 | 5 | 1 | Must | Affan |
| US-11 Manage trips and capacity | #11 | FR-08 | 5 | 1 | Must | Rizwan |
| US-12 Only I can see my bookings | #12 | SEC-01 | 5 | 1 | Must | Atharv |
| US-13 Lock out password guessing | #13 | SEC-04 | 5 | 1 | Must | Affan |
| US-04 See seats left | #4 | FR-04 | 3 | 2 | Must | Rizwan |
| US-14 Fast search | #14 | NFR-01 | 3 | 2 | Must | Rizwan |
| US-15 Fast booking | #15 | NFR-02 | 3 | 2 | Must | Rizwan |
| US-16 No double-booked seats | #16 | NFR-03 | 5 | 2 | Must | Rizwan |
| US-17 Recover after a restart | #17 | NFR-04 | 2 | 2 | Must | Atharv |
| US-18 Use it with the keyboard | #18 | NFR-05 | 2 | 2 | Should | Affan |
| US-19 Use it on any browser and phone | #19 | NFR-06 | 2 | 2 | Should | Affan |

Sprint 1: 12 stories, 56 points. Sprint 2: 7 stories, 20 points. Each member owns 19 points.

## The stories

### E1 Account and access

**US-01 Register an account** · #1 · FR-01 · 5 points · Sprint 1
> As a **visitor**, I want to **create an account with my name, email and a password**, so that **I can book trains and find my bookings later**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | no account uses my email | I register with a name, that email and a password of 12 or more characters | my passenger account is created and I am taken to sign-in |
| 2 | I am registering | my password has only 11 characters | registration is refused with a reason and no account is created |
| 3 | an account already uses my email (in any letter case) | I register with it | registration is refused and there is still exactly one account |
| 4 | I am registering | I leave my name empty | registration is refused |

Verified by `auth.test.js` (registration group), frontend `App.test.jsx` (registration page).

**US-02 Sign in** · #2 · FR-02 · 3 points · Sprint 1
> As a **passenger**, I want to **sign in with my email and password**, so that **I can book and manage my tickets**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | I have an account | I enter the right email and password | I am signed in and see the search page with my name |
| 2 | I have an account | I enter a wrong password | I see "Invalid email or password." and am not signed in |
| 3 | no account has my email | I try to sign in | I see the same "Invalid email or password.", so nobody can tell whether an email is registered |

Verified by `auth.test.js` (login group), `errorPaths.test.js`, `App.test.jsx`, live check TC-02a.

**US-08 Passwords stored safely** · #8 · SEC-02 · 2 points · Sprint 1
> As a **passenger**, I want **my password never to be stored or shown in readable form**, so that **a leak of the database or logs does not expose it**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | I have registered | the database is inspected | only a salted bcrypt hash of my password is stored |
| 2 | I sign in, fail to sign in or register | the API responses and audit rows are inspected | my password appears in none of them |

Verified by `auth.test.js`, `security.test.js`, live check TC-02e.

**US-09 Secure session** · #9 · SEC-03 · 5 points · Sprint 1
> As a **passenger**, I want **my session to travel over HTTPS, expire when I am idle and end when I sign out**, so that **someone using my computer or network later cannot act as me**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | I am signed in | I do nothing for 30 minutes and then make a request | the request is refused and I must sign in again |
| 2 | I signed out | the old session token is replayed | it is refused with 401 |
| 3 | the service is deployed behind its TLS proxy | I use the app | every API request goes over HTTPS |

Verified by `security.test.js`, `client.test.js` (a 401 clears the session), TC-09 (local TLS proxy; see D-04).

**US-12 Only I can see my bookings** · #12 · SEC-01 · 5 points · Sprint 1
> As a **passenger**, I want **nobody else to read or cancel my bookings**, and as an **administrator** I want **staff functions closed to passengers**, so that **personal data and the timetable stay protected**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | another passenger owns a booking | I try to cancel it | I get 404 and no booking details, and the booking is unchanged |
| 2 | I am a passenger | I call any administrator endpoint or open `/admin` | the server answers 403 and the app sends me back to search |
| 3 | I am not signed in | I call a booking endpoint | I get 401 |

Verified by `security.test.js`, `cancellation.test.js`, `admin.test.js`, `App.test.jsx`, live check SEC-01.

**US-13 Lock out password guessing** · #13 · SEC-04 · 5 points · Sprint 1
> As a **passenger**, I want **my account to lock for a while after repeated wrong passwords**, so that **nobody can guess my password by trying many times**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | five wrong passwords for my account within any 15 minutes | another sign-in is attempted, even with the right password | it is refused with "Too many failed sign-in attempts. Try again in 15 minutes." *(the 15-minute sliding window since PR #39; before that, five consecutive failures locked the account)* |
| 2 | my account was locked | 15 minutes pass | I can sign in with the right password |
| 3 | my wrong attempts are spread over more than 15 minutes | I keep trying | the account does not lock *(since PR #39)* |
| 4 | any of these attempts | the audit trail is inspected | the attempts and the lock are recorded without the password |

Verified by `auth.test.js` (lockout), `lockoutWindow.test.js`, `App.test.jsx`, live checks TC-02b–e.

### E2 Find a train

**US-03 Search for trains** · #3 · FR-03 · 8 points · Sprint 1
> As a **passenger**, I want to **search trains by origin, destination and travel date**, so that **I can find a train that fits my plans**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | trips exist between two cities | I search with that origin, destination and date | I see only trips on that route, earliest departure first |
| 2 | I search | I leave origin, destination or date empty | I am told all three are needed |
| 3 | a trip has been disabled | I search its route | it does not appear |
| 4 | I am looking at results | I pick another day on the date strip, or sort and filter | the list updates and shows the time zone of the times *(time zone since PR #44)* |

Note: results include trips departing *on or after* the chosen date (deviation D-09). Verified by
`search.test.js`, frontend `Search.test.jsx`.

**US-04 See seats left** · #4 · FR-04 · 3 points · Sprint 2
> As a **passenger**, I want to **see how many seats are left on each train**, so that **I know whether I can still book it**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | a train has N seats and some are booked | I view it | I see the number of unreserved seats, between 0 and N |
| 2 | every seat is booked | I view it | it shows "Sold out" and the Book button is disabled |

Verified by `availability.test.js`, `Search.test.jsx`, live check TC-04b.

**US-14 Fast search** · #14 · NFR-01 · 3 points · Sprint 2
> As a **passenger**, I want **search results to appear quickly even when the timetable is large**, so that **I do not give up waiting**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | 10,000 trips are stored and 50 users search at once | 200 searches are made | 95 % complete within 2 seconds (measured: 301 ms) |

Verified by `npm run test:load` (recorded in `TEST_EXECUTION_REPORT.md`).

### E3 Book and manage tickets

**US-05 Book a seat** · #5 · FR-05 · 5 points · Sprint 1
> As a **passenger**, I want to **book a seat on a train and get a PNR**, so that **I have a confirmed ticket I can refer to**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | an enabled train with free seats that has not departed | I press Book and the payment succeeds | exactly one seat is allocated and I see "Booked. PNR …, seat …" |
| 2 | the payment fails | I press Book | no booking is created and the seat stays free |
| 3 | my request is retried with the same idempotency key | it arrives again | I get the same booking, not a second one |
| 4 | a train is disabled or has already departed | I try to book it | the booking is refused and nothing is charged *(since PR #44)* |

Verified by `booking.test.js`, `bookingFailurePaths.test.js`, `bookingEligibility.test.js`, `idValidation.test.js`, `Search.test.jsx`, live checks TC-04 and TC-05.

**US-06 See my bookings** · #6 · FR-06 · 3 points · Sprint 1
> As a **passenger**, I want to **see all my bookings in one place**, so that **I can check my PNRs, seats and status**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | I have bookings | I open My bookings | I see each one with PNR, train, route, seat, fare and status |
| 2 | another passenger has bookings | I open My bookings | none of theirs appear |
| 3 | I have no bookings | I open My bookings | I see "No bookings yet." |

Verified by `booking.test.js`, `MyBookings.test.jsx`, live check TC-04c.

**US-10 Cancel a booking** · #10 · FR-07 · 5 points · Sprint 1
> As a **passenger**, I want to **cancel a booking before the train leaves and get a refund reference**, so that **my plans can change without losing track of my money**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | a confirmed booking of mine for a train that has not departed, and the refund succeeds | I press Cancel | it becomes Cancelled, its seat is released once, and I see "Refund reference: RFND-⟨PNR⟩" |
| 2 | the refund fails | I press Cancel | the booking is still cancelled and its seat released; I am told the refund could not be completed and no refund reference is shown or kept; the failed attempt is recorded *(message since PR #45)* |
| 3 | my refund succeeded and I reload My bookings later | — | the refund reference is still shown under the cancelled booking *(since PR #40)* |
| 4 | the booking is already cancelled, or the train has departed | I try to cancel | it is refused and no second seat is released |
| 5 | two cancel requests arrive at the same time | both are processed | exactly one succeeds and exactly one refund attempt is recorded |

Verified by `cancellation.test.js`, `cancellationRecord.test.js`, `MyBookings.test.jsx`, live checks TC-06a–f and the UI flow.

**US-15 Fast booking** · #15 · NFR-02 · 3 points · Sprint 2
> As a **passenger**, I want **booking to complete quickly at busy times**, so that **I am not left unsure whether I got the seat**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | 50 users book at once | 100 bookings are made | 95 % complete within 3 seconds (measured: 456 ms) |

Verified by `npm run test:load`.

**US-16 No double-booked seats** · #16 · NFR-03 · 5 points · Sprint 2
> As a **passenger**, I want to **be sure nobody else is given my seat**, so that **I do not arrive to find someone in it**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | one seat is left and 20 passengers book it at the same moment | all requests are processed | exactly one booking is confirmed, the rest are told no seats are left, and availability ends at 0, never below |

Verified by `admin.test.js` (20-way race), `bookingFailurePaths.test.js`, live check NFR-03 (8-way race).

### E4 Administration and audit

**US-11 Manage trips and capacity** · #11 · FR-08 · 5 points · Sprint 1
> As an **administrator**, I want to **create, edit and disable trips and their seat capacity**, so that **the timetable passengers see is correct**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | I am an administrator | I fill in and submit the Create trip form | the trip and its seats are created and listed |
| 2 | a trip has confirmed bookings | I try to reduce capacity below a booked seat | the change is refused |
| 3 | I disable a trip and confirm | — | it no longer appears in search and cannot be booked; existing bookings stay readable |
| 4 | I am a passenger | I try any of these | the server answers 403 |

Verified by `admin.test.js`, `errorPaths.test.js`, `idValidation.test.js`, `Admin.test.jsx`, admin keyboard matrix.

**US-07 Audit trail** · #7 · FR-09 · 5 points · Sprint 1
> As an **administrator**, I want **sign-ins, bookings, cancellations and trip changes to be recorded**, so that **I can investigate disputes and misuse**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | a sign-in succeeds, fails or is refused because the account is locked | I open Recent audit events | I see the time, who did it, the action and the outcome |
| 2 | a booking is confirmed, or refused because no seat is left, the payment failed or the trip cannot be booked | I open Recent audit events | the booking attempt and its outcome are listed |
| 3 | a cancellation succeeds, or is refused (not my booking, already cancelled, too late) | I open Recent audit events | the attempt and its outcome are listed |
| 4 | I create, edit or disable a trip successfully | I open Recent audit events | the change is listed |
| 5 | a sign-in fails | the audit trail is inspected | the failure is recorded without the password |

Not recorded: requests rejected before they reach these actions (a malformed id or missing field,
an unauthenticated or forbidden request), admin changes that are refused, and failed registrations.
FR-09 asks for sign-ins, booking confirmations, cancellations and administrator trip changes, which
the criteria above cover.

Verified by `auth.test.js`, `cancellation.test.js`, `admin.test.js`, `Admin.test.jsx`, live check TC-02d.

### E5 Reliable and accessible service

**US-17 Recover after a restart** · #17 · NFR-04 · 2 points · Sprint 2
> As an **operator**, I want **the service to come back quickly after a restart without losing bookings**, so that **passengers keep their tickets through an outage**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | bookings have been confirmed | the application process is restarted | `/health` answers within 60 seconds (measured: 691 ms) and every confirmed booking is still there |

Verified by `scripts/recoveryCheck.sh` (recorded in `TEST_EXECUTION_REPORT.md`).

**US-18 Use it with the keyboard** · #18 · NFR-05 · 2 points · Sprint 2
> As a **passenger or administrator who cannot use a mouse**, I want to **do everything with the keyboard and hear what each control does**, so that **I can use the service on my own**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | I use only Tab, Enter and typing | I register, search, book and cancel | I can finish every step, and the focused control is always visible |
| 2 | I am an administrator using the keyboard | I create, edit and disable a trip | I can finish every step *(admin pages checked since PR #41)* |
| 3 | any input or button | its accessible name is read, as a screen reader would | the name says what it does, including which trip or booking it acts on *(checked programmatically; not tested with a real screen reader)* |

Verified by `evidence/nfr05-nfr06/RESULTS.md` (27 of 27 steps), `evidence/admin-matrix/RESULTS.md` (28 of 28), `App.test.jsx` (skip link).

**US-19 Use it on any browser and phone** · #19 · NFR-06 · 2 points · Sprint 2
> As a **passenger**, I want **the site to work in Chrome, Edge and Firefox, on a phone or a laptop**, so that **I can book from whatever device I have**.

| # | Given | When | Then |
|---|---|---|---|
| 1 | Chrome, Edge or Firefox at 375 px or 1280 px wide | I open any page | the page itself has no sideways scrolling and every form fits; wide tables scroll inside their own box |

Verified by `evidence/nfr05-nfr06/RESULTS.md` (8 of 8 pages, 3 browsers × 2 widths) and the admin matrix.

## Quality of the stories (INVEST)

| Check | How the backlog meets it |
|---|---|
| Independent | Each story has its own issue and can be demonstrated alone; booking (US-05) needs sign-in (US-02) only as a precondition |
| Negotiable | The "so that" states the need; the acceptance criteria, not the story, fix the exact behaviour |
| Valuable | Every story names who benefits; quality stories name the passenger, administrator or operator they serve |
| Estimable | Every story has Fibonacci story points (2, 3, 5 or 8) from the issue's `SP` label |
| Small | The largest story is 8 points (search); each fitted inside one sprint |
| Testable | Every story has Given/When/Then criteria and names the tests that check them |

## Definition of Done

A backlog item is Done when its pull request is merged into `main` after review, CI passes, its
behaviour is covered by an automated test or a recorded check, and its issue is closed. All 19 items
met this on 19 November 2026 against their original requirement statements; see
[`SPRINT_BURNDOWN.md`](SPRINT_BURNDOWN.md) for when each closed. The user-story acceptance criteria
were written on 4 December 2026 and are met by the system as of that date, including the behaviour
added later and marked *(since PR #n)*.
