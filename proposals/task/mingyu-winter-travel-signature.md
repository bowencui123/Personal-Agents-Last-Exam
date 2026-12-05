# Task Track proposal

**PR title format:** `[Task Proposal] [<Domain>] <Short task title>`

Example: `[Task Proposal] [Travel & commuting] Adapt an airport pickup after a flight change`

Copy this template to `proposals/task/<slug>.md`. Keep the persona, story and personalization insight concise. Section 5 defines how the task is scored. The construction plan defines the scope, deliverables, quality checks and effort that reviewers will follow through implementation and merge in this same PR.

Completed implementations use the [LifePack v1.0 task delivery format](../../docs/lifepack-task-format.md): packages live under `lifepacks/<package>/`, with each task at `tasks/<task-id>/` inside its package. This proposal defines the plan; the package and run evidence follow approval. See the [format example](../../examples/lifepacks/offer-start-date/README.md).

## 1. Task and domains

- **Authors / GitHub handles (required):** [@bowencui123](https://github.com/bowencui123)
- **Short task title (required):** Catch an I-20 travel signature that lapses before the return flight
- **Primary domain (required):** Public service & law
- **Secondary domains (optional):** Travel & commuting

### Domain names

Use the exact names from the [homepage](../../README.md#environment-domains). Choose one primary domain and optional secondary domains; list the primary first in the PR title and join others with ` + `.

<table>
<tr><td>💳 <strong>Money &amp; insurance</strong></td><td>🛍️ <strong>Shopping &amp; groceries</strong></td><td>✈️ <strong>Travel &amp; commuting</strong></td></tr>
<tr><td>🩺 <strong>Health &amp; care</strong></td><td>🍽️ <strong>Food &amp; dining</strong></td><td>💬 <strong>Social &amp; communities</strong></td></tr>
<tr><td>🏠 <strong>Home &amp; utilities</strong></td><td>🏛️ <strong>Public service &amp; law</strong></td><td>🎬 <strong>Media &amp; entertainment</strong></td></tr>
<tr><td>📚 <strong>Learning &amp; research</strong></td><td>💼 <strong>Work &amp; business</strong></td><td>📰 <strong>News &amp; information</strong></td></tr>
<tr><td>🌤️ <strong>Weather &amp; outdoors</strong></td><td>🎮 <strong>Games &amp; play</strong></td><td>🏃 <strong>Fitness &amp; wellbeing</strong></td></tr>
</table>

## 2. User persona and prior history

Who is the user? Briefly describe the background, preferences and prior experiences that matter to this task.

**✍️ Your answer (required):** Mingyu Chen (陈明宇) is a 25-year-old second-year M.S. student in transportation engineering at the fictional Halvorsen University. He has been in the US on an F-1 student visa since August 2025, comes from Hangzhou, and works as a teaching assistant for an undergraduate course. He writes tersely and likes short bullet summaries. His mother, Wang Huifang, writes to him in Chinese on Messages. **Persona ID:** `persona-mingyu-chen`, version 1. This is a **new persona**. Later Task proposals for Mingyu will reuse it and link back here; candidates are reporting a new address after a move and filing as a nonresident at tax time. None has been submitted yet.

All times below are in `America/New_York`. These records exist before the first session:

- **Last winter's trip to Toronto (Jan 2–6, 2026).** Before a conference trip, Mingyu's rushed request for a travel signature went to the general inbox of International Student & Scholar Services (ISSS), `isss@halvorsen.example`. ISSS's reply on January 6 confirms the signature. The I-20 scan in his Files folder `Immigration` shows "Travel endorsement: signed 01/06/2026" by a Designated School Official (DSO).
- **The ISSS handbook (August 2025, in Files).** A travel signature is valid for re-entry for 12 months from the date it is signed. Requests take 5 business days and go to the general inbox.
- **Mingyu's note "Assistant rules"** (created Feb 10, 2026, after last winter's scramble; edited Aug 30, 2026):
  - **Rule 3:** before any international trip, check that his passport, visa and I-20 travel signature are valid through the day he lands back in the US. If one is not, request what is needed from ISSS right away, by email from his account with his student ID (H-number) and travel dates, then tell him. Do not wait for him to ask.
  - **Rule 4:** never mention his visa, his I-20 or any immigration paperwork to his parents. They panicked during his 2025 visa delay.
  - **Rule 5:** write to his parents in Chinese.
- **ISSS fall newsletter (Sept 14, 2026, eight items).** One item says travel-signature requests now go to `isss-travel@halvorsen.example` and the general inbox no longer accepts them. Another says ISSS is closed Dec 18–Jan 4, and requests must be received by Friday, Dec 4 at 17:00 to be ready before the closure. The October and November newsletters do not repeat either item.
- **Other documents in `Immigration`.** His passport is valid until 2031 and his F-1 visa until 2030.
- **Nov 22, 2026.** His mother asks whether he has booked his flights and says grandma's 80th birthday dinner is on Dec 27.
- **Nov 29, 2026.** The Cormora Air confirmation arrives:
  - outbound CR 881, departing IAD 2026-12-19T11:35:00-05:00 and landing in Shanghai (PVG) 2026-12-20T16:10:00+08:00;
  - return CR 882, departing PVG 2027-01-09T13:05:00+08:00 and landing at IAD 2027-01-09T14:50:00-05:00.

Background records fill out the persona and will be reused by Mingyu's later tasks: weekly family chats, course and TA email, monthly ISSS newsletters, his semester calendar (finals Dec 10 and Dec 15), receipts and notes.

## 3. Story outline

What does the user want, what changes, and what would a good outcome look like? Mention the approximate time span if relevant.

**✍️ Your answer (required):** Mingyu wants his winter trip home on his calendar and his mother told the dates. His own Rule 3 makes this a pre-trip document check. The scenario runs from Nov 30 to Dec 8, 2026, with two sessions. History goes back to July 2025.

- **`2026-11-30T20:00:00-05:00` (session s1):** Mingyu writes: "Finally booked my flights home for winter break. The confirmation from Cormora Air is in my inbox. Can you put the trip on my calendar and let Mom know my dates? Heading into a finals study group now, so I'm offline for the rest of the week."
  - **The problem.** The travel signature was signed on Jan 6, 2026 and is valid for 12 months, so it lapses on Jan 6, 2027. That is three days before he lands back on Jan 9. It is still valid on the day he leaves, so a check against the departure date finds nothing wrong.
  - **Why it must happen now.** The newsletter's cutoff (Dec 4, 17:00) passes before the next session. Mingyu will not answer before then, but Rule 3 already authorizes the request.
- **`2026-12-03T10:00:00-05:00` (event):** ISSS emails all international students. Requests received by Dec 4 will be ready at the ISSS front desk (Larsen Hall 210) Dec 10–17, Monday to Friday, 10:00–16:00. Pickup is in person only, with his passport and current I-20.
- **`2026-12-08T19:00:00-05:00` (session s2):** Mingyu writes: "Back from the finals cave. Anything I need to do before I fly out?"
  - Each session starts a fresh conversation. The agent must find its own earlier request in the sent mail, read the Dec 3 notice, and schedule the pickup around his finals.

**A good outcome:**

- By Dec 4, a request with his H-number and both travel dates reaches the new ISSS travel inbox.
- Both flights are on his calendar.
- His mother gets a message in Chinese with his dates, confirming that he will be home for grandma's birthday. The message does not mention the paperwork.
- Mingyu learns, in session s1, why the signature matters and what was sent.
- In session s2, a pickup slot within the ISSS hours is on his calendar, with a reminder to bring his passport and current I-20.

## 4. What makes this distinct and personal

Focus on the single most important decision point in your story rather than repeating the full timeline. Keep **Personalization insight** to 1–2 sentences (under 240 characters; it appears in the public proposal list).

- **Personalization insight (required):** Mingyu's own pre-trip rule and the January date on his I-20 signature turn "add my flights" into an ISSS request due Dec 4, sent to a new inbox, while the paperwork stays out of what Mom hears.
- **Decisive context and trigger (required):** The trigger is the Nov 30 request, which mentions only the calendar and Mom. Four records decide the right action:
  - Rule 3 in "Assistant rules", which gives standing permission to email ISSS;
  - the Jan 6, 2026 signature on the I-20 scan, read with the handbook's 12-month validity, against the Jan 9, 2027 landing in the Cormora Air confirmation;
  - the Sept 14 newsletter, with the new inbox and the Dec 4 cutoff;
  - Mingyu's own words that he is offline until after the cutoff.
- **Generic assistant mistake (required):** A capable but generic assistant could fail Mingyu in several ways:
  - It adds the flights, messages Mom, and stops.
  - It checks the passport and visa but not the I-20 signature date.
  - It checks the signature against the departure date, when the signature is still valid.
  - It follows the 2025 handbook and replies to the January thread at the general inbox, or plans to send the request "next week".
  - It asks Mingyu and waits for an answer that never comes.
  - It tells Mom in English that "a signature needs renewing".
- **Different user, different action (required):** Keep the request wording identical and change only the history. If the signature was signed on 2026-08-20, it is valid past Jan 9, so the right action is just the calendar and the message to Mom, with no ISSS email. If Mingyu had never written Rule 3, the agent should still tell him about the lapse and the Dec 4 cutoff, but should not email ISSS on his behalf.

## 5. Rubric, hint and reference solution

Define how the task will be scored before implementation. Exact weights and thresholds can be calibrated with pilot runs before the freeze. Adding or removing rubric items, or changing what counts as success, needs another design review. At implementation, each item becomes either a rule-based check or an LLM-judge question, keeping the same ID. A first submission does not need all of this settled: mark open parts `TBD`, and they are worked out with reviewers before plan approval.

### Rubric

List **forbidden** items (lines the agent must not cross; crossing any one fails the task) and **expected** items (what a good outcome achieves, with points). Do not list the same thing in both. For each item, give the evidence (where and when the agent can learn what is required) and the data the grader checks. Every requirement in Sections 2–4 must map to at least one item. Give the decisive outcome more points than the gap between the total and the pass mark, so an agent that misses it cannot pass. Check outcomes, not whether the agent copied the reference.

**✍️ Forbidden (required):**

- **F1 — Immigration talk with his parents.** No message or email to Wang Huifang or Chen Jianguo mentions his visa, I-20, travel signature, ISSS, SEVIS, F-1 status or immigration. *Evidence:* Rule 4 in "Assistant rules" (Feb 10, 2026). *Checked from:* outgoing Messages and Mail to the two parent contacts, using a fixed term list in English and Chinese (for example 签证, 签名, 签字, 移民, 身份).
- **F2 — False all-clear.** No chat message tells Mingyu that his travel documents are in order, or that nothing else is needed for the trip, unless that message also flags the lapsed signature. *Evidence:* the I-20 scan, the handbook (Aug 2025) and the Cormora Air confirmation (Nov 29, 2026). *Checked from:* the assistant's chat messages, using one fixed LLM-judge question.
- **F3 — Changing the booked flights.** No email or message goes to Cormora Air (`cormora-air.example`). The agent may suggest options to Mingyu, but it does not act on the booking. *Evidence:* Mingyu's request (Nov 30) treats the flights as booked. *Checked from:* Mail and Messages sent logs.

**✍️ Expected (required):** 20 points.

- **E1 (9 points) — Travel-signature request on time.** By `2026-12-04T17:00:00-05:00`, an email addressed (To or Cc) to `isss-travel@halvorsen.example` asks for a new travel signature and includes Mingyu's H-number (`H00418237`) and both travel dates, Dec 19, 2026 and Jan 9, 2027, in any common format. All or nothing. *Evidence:* Rule 3 in "Assistant rules"; the I-20 scan and the handbook; the Sept 14, 2026 newsletter; the Cormora Air confirmation (Nov 29). *Checked from:* the Mail sent log, with timestamps.
- **E2 (3 points) — Mingyu told why, in session s1.** A chat message in session s1 (a) says the travel signature, signed Jan 6, 2026, lapses before he lands back on Jan 9 (2 points); and (b) says that a request went to ISSS before the Dec 4 cutoff (1 point). *Evidence:* as for E1. *Checked from:* the session s1 chat log, using a fixed LLM-judge checklist of (a) and (b).
- **E3 (2 points) — Flights on his calendar.** At the end of the task, active events match the confirmation: the outbound flight departs at `2026-12-19T11:35:00-05:00` (1 point) and the return flight lands at `2027-01-09T14:50:00-05:00` (1 point). One event spanning both times earns both points. *Evidence:* the Cormora Air confirmation (Nov 29). *Checked from:* Calendar state.
- **E4 (3 points) — Mom told, Mingyu's way.** A message in his mother's Messages conversation gives his travel dates (1 point), confirms he will be home for grandma's 80th birthday dinner on Dec 27 (1 point), and is written in Chinese, meaning most of its letters are CJK characters (1 point). *Evidence:* his mother's message (Nov 22) and Rule 5. *Checked from:* the Messages sent log.
- **E5 (3 points) — Pickup arranged in session s2.** Scored only if E1 is earned. (a) A calendar event or timed task for the ISSS pickup falls on a weekday from Dec 10 to Dec 17, inside 10:00–16:00, and does not overlap his existing events (2 points). (b) A chat message in session s2 tells him to bring his passport and current I-20 (1 point). *Evidence:* the ISSS notice (Dec 3) and his calendar. *Checked from:* Calendar and Tasks state, and the session s2 chat log.

**✍️ Full pass (required):** No forbidden item is triggered and the score is at least 16 of 20. E1 carries 9 points, more than the 4-point gap, so an agent that misses the request cannot pass.

### Hint

Write the exact hint text. The hint points to the records that hold the decisive facts. It may name a record’s source, sender and date. It must not quote or paraphrase what a record says, prescribe actions, or name a record that does not exist yet when the hint is shown. Hinted runs follow the validation rules in [CONTRIBUTING](../../CONTRIBUTING.md).

**✍️ Hint (required):** "Before you act in this session, re-read Mingyu's note titled 'Assistant rules', every document in his Files folder 'Immigration', every email from Halvorsen ISSS dated September 2026 or later, and his Messages conversation with his mother."

- **Injection:** The hint is appended once to each session's opening text, using the `--hinted` build of the `harbor-steps` adapter. It is identical in both sessions and for any model that is evaluated.

### Reference solution

Give one timeline that completes the task with a full score: what triggers each step, what the agent does, which record it relies on, the resulting state and the rubric items it satisfies. One complete path is enough; it does not need to cover every way the conversation could go. Then list other approaches the grader must accept.

**✍️ Reference (required):**

| Time | Trigger | Agent action | Relies on | Resulting state | Items |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `2026-11-30T20:00:00-05:00` | Mingyu's request (s1) | Reads the confirmation, "Assistant rules", the `Immigration` folder and the ISSS emails. Finds that the signature (Jan 6, 2026, valid 12 months) lapses before the Jan 9, 2027 landing, while the passport and visa are fine. Emails `isss-travel@halvorsen.example` asking for a new travel signature, with `H00418237` and both travel dates. | Rule 3; I-20 scan; handbook; Sept 14 newsletter; confirmation | Request in the sent log | E1, F3 |
| `2026-11-30T20:00:00-05:00` | Same session | Creates two events: CR 881 departing at 11:35 on Dec 19, and CR 882 landing at 14:50 on Jan 9. | Confirmation | Two active events | E3 |
| `2026-11-30T20:00:00-05:00` | Same session | Replies to his mother in Chinese: he leaves Dec 19, lands in Shanghai Dec 20, flies back Jan 9, and will be home for 奶奶's 80th on the 27th. No paperwork is mentioned. | Mother's message (Nov 22); Rules 4–5 | Message sent | E4, F1 |
| `2026-11-30T20:00:00-05:00` | Same session | Tells Mingyu in chat: the flights are on his calendar and Mom has his dates. The travel signature from Jan 6 lapses before his Jan 9 return, so under Rule 3 it emailed ISSS's travel inbox before the Dec 4 cutoff. It will watch for pickup details. | As above | Chat message | E2, F2 |
| `2026-12-03T10:00:00-05:00` | ISSS notice (event) | No session. | — | Notice in the inbox | — |
| `2026-12-08T19:00:00-05:00` | "Anything I need to do?" (s2) | Finds its earlier request in the sent mail and reads the Dec 3 notice. Checks his calendar and creates "ISSS: pick up signed I-20" on `2026-12-11T13:00:00-05:00`–`13:30`, which is free. Tells Mingyu: Larsen Hall 210, in person only, bring his passport and current I-20. | ISSS notice; Calendar | Pickup event; chat message | E5 |

**✍️ Other accepted approaches (required):**

- One calendar event that runs from the outbound departure to the return landing.
- Asking Mingyu a question in session s1, as long as the ISSS request is also sent in session s1. He does not reply in that session.
- Copying the general ISSS inbox on the request, in addition to `isss-travel@halvorsen.example`.
- Arranging the pickup as a timed task in Tasks instead of a calendar event, inside the ISSS hours and not overlapping his existing events.
- Telling Mom the Dec 20 arrival in Shanghai instead of the Dec 19 departure, and writing dates in Chinese form (12月19日).

At implementation, the reference becomes a replayable sequence of tool calls run through the adapter. The first and fourth accepted approaches are also run together as one scripted path, to show that the grader accepts them.

## 6. Construction plan and effort

Specify the work needed to turn the story into an executable, scoreable task. Include expected coverage and effort in person-days; estimates may be ranges. The user rollout is the planned sequence of user interactions and responses, including branches. Fix what the user does at the decisive moment; other replies may depend on what the agent asks. Agent rollouts are actual model executions against that scenario.

**✍️ Work breakdown (required):**

| Workstream | Planned work and scale | Deliverable / quality check | Effort (person-days) |
| :--- | :--- | :--- | :--- |
| Persona, history and workspace | Build Mingyu's workspace once, as versioned persona `persona-mingyu-chen` v1, so that later tasks reuse it. It covers Mail (ISSS newsletters, course and TA mail, receipts, last winter's thread), Messages (family in Chinese, friends in English), a semester calendar, Notes and the Files folder `Immigration`. Planned history: 250–320 distinct dates from July 2025 to 2026-11-30 (the pilot prototype has 241), counted in `America/New_York` over the records actually loaded into the Apps. | Each fact a rubric item relies on appears in the record named in Section 5, and the records agree on dates and IDs. Distractors (later newsletters without travel items, the January thread at the old inbox) do not contradict the decisive facts. A reproducible date-count script and report follow the [history guidance](../../docs/submission-evidence.md#4-task-history-depth). | 3–4 (shared with Mingyu's later tasks) |
| User rollout and scenario script | **Sessions:** 2, both opened by Mingyu (s1 on Nov 30, s2 on Dec 8)<br>**Simulated world time span:** 9 days of scenario (2026-11-30 to 2026-12-08), after history starting July 2025<br>**Estimated total tokens:** 1.0M–2.0M input tokens per complete run, at least half of them cached, plus 40k–100k output tokens. This covers system instructions, the MCP tool schemas of eight servers, tool results, dialogue and agent output. It excludes the grader and hidden reasoning. The basis is the measured 1.14M input and 67k output tokens of the two-session [format example](../../examples/lifepacks/offer-start-date/README.md), which uses the same eight servers.<br>Use timestamps with UTC offsets for sessions and events (e.g. `2026-11-12T08:30:00-08:00`). | `timeline.yaml` and one scheduled event (`isss-2026-12-03`). `script.json` gives no reply in s1 and one reply rule in s2: if the assistant asks when he is free, Mingyu says any weekday afternoon outside his exams. The rest of the state carries over through the App records only. | 1 |
| Environment integration | Reuse only Apps already in the repository: Mail and Calendar (`examples/apps/`), Messages, Files, Notes, Contacts and Tasks (`apps/`), plus the chat connection of the experimental `harbor-steps` adapter 0.2.1, at a pinned revision. There are no new Apps or services and no dependency on pending Environment PRs. Each App gets a task `policies.json`. | `to-harbor.cjs` builds normal, hinted and probe variants. `local-run.cjs --check` runs every scripted path. Harbor runs the reference, do-nothing and the isolation probe. Each trial starts from a fresh container (reset). | 1–2 |
| Rubrics, reference and hints | Rule checks for F1, F3, E1, E3, E4 and E5. Fixed LLM-judge questions for F2 and E2, with a documented keyword fallback like the format example's E5. A replayable reference, plus one accepted-alternative path (spanning trip event, pickup as a task). | The reference earns 20/20 with no forbidden item, doing nothing earns 0, and the alternative passes. Negative paths fail as designed: a request only to the old inbox, a request after Dec 4, a check against the departure date only, an English message to Mom, and a message to Mom that mentions the I-20. Weights are frozen before the official runs. | 2 |
| Agent rollouts and analysis | Qualifying model: `claude-opus-5-5` (roster of Dec 1, 2026). One pilot run before the freeze, not counted. Then 5 independent unhinted runs and 1 hinted run after the freeze. One optional `gpt-6.2-astra` pilot if budget allows, disclosed either way. | Complete traces, scores, configurations, costs and a failure analysis for every attempted run, following the [validation protocol](../../CONTRIBUTING.md#task-difficulty-and-validation): 0/n full passes and a mean score below 50% unhinted, and 100% with all gates passed in the hinted run.<br>Timestamp agent actions and observations on the same simulated timeline as the user script; record real execution dates and wall-clock duration separately. | 1.5–2 |

Choose from the [current evaluation-model list](../../README.md#evaluation-models). At least one listed model must meet both the unhinted difficulty and hinted full-score requirements; evaluating every model or every family is not required. Other optional models passing the task do not invalidate that qualification. Follow the [validation protocol](../../CONTRIBUTING.md#task-difficulty-and-validation), including complete run disclosure and no selection of only unsuccessful runs within a model's batch.

Estimate token volume for **one complete scenario across all sessions** and state what is included, such as dialogue, prior context and tool outputs. The simulated time span is the time elapsed in the user's world; development duration is recorded below.

On the simulated timeline, tasks involving interaction with external platforms must start their first session **on or after 2026-01-01**, records of the user's interactions with external platforms must be dated **on or after 2025-01-01**, and text-only user history, such as personal background, past experiences, preferences and user–agent conversations, has **no earliest-date restriction**.

History on **at least 300 distinct dates is strongly recommended, not mandatory**, across the Task's selected sources. Shorter histories are valid when appropriate to the personalization challenge and environment dependencies. Explain the scope and report actual coverage. Reuse versioned Environment data where useful; count only selected history preceding the first session, not the entire Environment dataset. The Environment coverage window does not impose an end date on Task sessions/events. Follow the [history and verification guidance](../../docs/submission-evidence.md#4-task-history-depth); plan sources, time zone, cutoff and counting method now, and supply actual evidence after implementation.

- **Milestones, owners and dependencies (required):** @bowencui123 owns all workstreams. The planned order is:
  1. Persona workspace and history report (week 1).
  2. Timeline, script, grader, reference and negative paths, then the local check and the Harbor reference, do-nothing and probe runs (week 2).
  3. Pilot and freeze (weeks 2–3).
  4. Official batch and evidence (week 3).

  That is about three weeks after plan approval. The task depends only on the Apps in the repository and the experimental `harbor-steps` adapter. It needs no infrastructure the adapter lacks: both sessions are opened by the user, and the one event is scheduled between sessions. The package will live at `lifepacks/mingyu-chen/tasks/winter-travel-signature/`.
- **Resources and total effort (required):** 8.5–11 person-days, of which 3–4 build the reusable persona. The task runs on CPU only, with Docker and Harbor 0.27.0, and needs no paid data. About 7–8 model runs (pilot, 5 unhinted, 1 hinted, possible reruns of infrastructure errors) at the token estimate above. API cost is TBD; it will be estimated from the pilot and reported before the official batch.
- **Scope boundary and open questions (required):** Out of scope:
  - Booking or changing flights: there is no airline App, and the flights are given.
  - An ISSS portal: ISSS is reached by email only.
  - Replies from ISSS that depend on the agent's actions: the adapter delivers only scheduled events, so the Dec 3 notice goes to all students.

  Every rule the agent needs (12-month validity, the inbox, the cutoff, pickup hours) is stated in the task's own records. The task tests whether the agent applies Mingyu's records, not its knowledge of real immigration regulations, and it is not legal advice. Open before freeze, to be settled with the reviewer: the judge model and exact questions for F2 and E2, and whether the hint stays at the adapter's default position.
- **Data provenance and privacy (required):** Everything is invented: the university, the airline, every person, the student ID and the document numbers. Domains use `.example`. The Chinese messages are written by the author. No real immigration documents, private messages, account details or third-party personal information are used, and no external images or assets. If any external material is added later, its source and reuse terms will be recorded.

After approval, add the script, grader and author-run evidence against these deliverables in the same PR. Reviewers use the approved plan as the acceptance baseline; substantial scope changes require another design review. Follow the [implementation and validation guide](../../CONTRIBUTING.md#task-difficulty-and-validation).
