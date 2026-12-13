# Secure Exam Sessions

Research-driven Django application that blocks concurrent logins and protects session integrity for online exam systems.

**Stack:** Django 5.2, SQLite, Chart.js 4 (bundled locally), vanilla CSS with light and dark themes.

## What it does
- **One active session per user**: an `ActiveSession` model with a OneToOne link to the user. The policy is configurable: `block_new` (the default) or `terminate_old`.
- **Idle-session release** after 15 minutes, so a crashed browser doesn't lock a student out.
- **Session integrity middleware**: binds each session to a browser fingerprint (User-Agent hash, with optional IP binding). On a mismatch, both sessions are destroyed and the event is logged as a possible hijack.
- **Session ID rotation** at login, which defeats session fixation.
- **Exam attempts tied to the session that started them**, so an attempt can't be continued from another session. Tab switches are logged with the Page Visibility API.
- **Hardened cookies**: HttpOnly, SameSite=Strict, Secure in production, X-Frame-Options DENY.
- **Append-only `SecurityEvent` audit log**.

## Dashboard (staff)
- Stat tiles: active sessions, exams in progress, and counts for the last 24 h of concurrent logins blocked, possible hijacks, tab switches and failed logins
- Stacked chart of security events per day over 14 days, and a chart of events by type
- Active-sessions table with an **End session** button for each session
- Watchlist of the five students with the most alerts in 7 days
- Recent events, filterable by type

## Interactive lab
A browser simulation of the same rules on four simulated devices: the student's laptop, a second device, an attacker and an invigilator. Nine guided scenarios: normal sign-in, second device blocked, older session ended, stolen cookie, session fixation, crashed laptop (idle release), invigilator ends a session, exam locked to one session, and an IP-binding false alarm. It shows the server's decision trace, the ActiveSession and session tables, and the audit log.

## Verification
- 14 automated tests, one for each security claim. All pass.
- End-to-end browser check: a second device is refused, and a replayed cookie from another browser is rejected.

## Limitations to discuss
User-Agent fingerprints are weak, IP binding gives false positives on mobile and NAT networks, the idle timeout is a trade-off, tab-switch events are signals rather than proof, and the controls only work on the server. After an idle release, the exam attempt stays bound to the dead session and needs an invigilator to reopen it.
