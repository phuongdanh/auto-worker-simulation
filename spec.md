# Auto Worker Simulation — Specification

## 1. Purpose

**Auto Worker Simulation** is a tool that makes a computer *look* like it is being actively used by a real person, even when nobody is at the keyboard.

It is built for **remote workers — particularly video editors and other creatives** — who need their workstation to appear "alive" during work hours (for example, while they are asleep or otherwise away). When the tool is running, the machine browses the web, opens common apps, moves the cursor, and switches windows in a natural, randomized rhythm — exactly the kind of low-intensity activity that a working professional generates throughout the day.

## 2. Who It Is For

- Remote workers whose presence is monitored by activity-tracking software, screen-recording tools, or "are you online" indicators.
- Video editors and other creatives in time-zone-shifted contracts who need their workstation to register as active during the client's working hours.
- Anyone who wants their machine to simulate a continuous, human-like work session without manual involvement.

## 3. What It Does

Once started, the tool runs continuously in the background and produces a steady stream of believable workstation activity. Specifically, it can:

### 3.1 Browse the Internet Like a Real Person

- Opens a **real Chrome browser** signed in with the user's actual profile (so cookies, history, and logins look authentic).
- Visits websites from a configurable list of favorites (search engines, news sites, encyclopedias, forums, etc.).
- Performs **searches** on randomized topics from a keyword pool.
- **Scrolls pages naturally** — varying speeds, scroll distances, and pause times.
- Inserts **random delays** between actions so timing patterns look human, not robotic.

### 3.2 Open and Use Desktop Applications

- Launches and **brings focus to common work apps** such as Discord and Telegram.
- **Switches between open applications** in a natural sequence, the same way a person flicks between their editor, chat, and browser.
- Triggers **keyboard shortcuts** inside those apps — for example, hopping between Discord channels or Telegram chats — so each app shows recent in-app activity, not just a stale open window.

### 3.3 Simulate Light Workstation Activity

- Moves the **mouse cursor to random positions** on the screen at irregular intervals.
- Generates **idle but visible** behavior so the system never falls into a "no input detected" state.
- Mixes long quiet stretches with bursts of activity, the way a real person works (focus, pause, check messages, scroll, focus again).

### 3.4 Schedule Itself

- A built-in **task scheduler** picks one of the available activities at random and runs it.
- After each activity, the tool waits a **randomized amount of time** (configurable — typically a few minutes to ~15 minutes) before starting the next one.
- This prevents repetitive patterns that would otherwise reveal the automation.

## 4. Built-in Activity Types

| Activity      | What It Looks Like to a Viewer                                                              |
| ------------- | ------------------------------------------------------------------------------------------- |
| **Research**  | A browser tab opens, a website loads, the page is scrolled, a search is performed, more scrolling happens, then the tab closes. |
| **Discord**   | Discord comes to the foreground, the cursor moves, a different channel is opened, the cursor moves again. |
| **Telegram**  | Telegram comes to the foreground, the cursor moves, the user appears to flip to another chat, the cursor moves again. |
| **Idle**      | The cursor drifts to several different spots on the screen over a few minutes — the digital equivalent of someone thinking with their hand on the mouse. |

The list is intentionally extensible — additional activity types can be added over time without changing the rest of the tool.

## 5. Configuration

The user controls behavior through a simple settings file. The configurable items are:

- **Which Chrome profile to use** (so the browser opens already signed in as the user).
- **Which websites to visit** (a comma-separated list).
- **Which search keywords to use** (a comma-separated list).
- **Which apps to drive** (Discord, Telegram, etc., by path).
- **Pacing**:
  - Minimum and maximum delay between small actions (e.g., scrolls, clicks).
  - Minimum and maximum gap (in minutes) between scheduled activities.

Sensible defaults are provided for both Windows and macOS so the tool runs without heavy setup.

## 6. Operating Behavior

- The tool runs as a **single long-lived session**. Start it once at the beginning of a shift; stop it when the shift ends.
- On shutdown (Ctrl-C), it cleanly closes the browser and stops the scheduler.
- All activity is **logged with timestamps** to a log file, so the user can review what the simulated worker did during the night.
- Errors in any single activity (e.g., a website fails to load, an app is missing) **do not crash the tool** — it logs the issue and continues with the next scheduled activity.

## 7. Design Principles

1. **Believability over breadth.** A small number of activities done convincingly beats a long list of mechanical ones.
2. **Randomized, not scripted.** Every timing, every choice, every scroll length varies. No two sessions look the same.
3. **Uses the real user's environment.** Real browser profile, real installed apps, real shortcuts — nothing about the surface behavior is "synthetic."
4. **Hands-off operation.** Once configured, it requires zero supervision for a full sleep cycle.
5. **Extensible.** New activities (e.g., open a video-editing app, browse a stock-footage site, idle in a project folder) can be added when the user's role calls for them.

## 8. Out of Scope

- It does **not** produce actual work output (no editing, no posting, no messaging).
- It does **not** evade fingerprint- or behavior-based bot detection beyond what a real Chrome profile naturally provides.
- It does **not** collect, scrape, or store data from the sites it visits.
- It is **not** a multi-account or multi-machine orchestration system — it simulates **one** worker on **one** machine.

## 9. Typical Day-in-the-Life

A remote video editor finishes their evening, starts the tool, and goes to sleep. Throughout the night:

- Their Chrome shows recent activity on news sites, YouTube, Wikipedia, and a few project-related searches.
- Discord shows them as online with the channel-read state advancing every so often.
- Telegram shows them present with chat focus shifting now and then.
- Their cursor periodically moves; the screen never goes idle.
- Their activity tracker, screen recorder, or "online" indicator sees a normal, working professional.

In the morning, they stop the tool, review the log if curious, and start their actual workday.
