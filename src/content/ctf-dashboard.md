# CTF Challenge Suite & Dashboard

Capture-the-flag challenges I built during my Cybersecurity Content Developer internship at CTFd LLC, and the practice CTF dashboard I later built from them.

## The challenge suite (CTFd LLC, Aug–Nov 2023)
- Created capture-the-flag challenges in cryptography, web, reverse engineering, networking and forensics, solvable with tools like Wireshark, CyberChef, John the Ripper, DNS tricks with Kali and Shodan.
- The challenges ran on CTFd for a CUNY student workshop and competition held by Cyber NYC (NYCEDC). The top three finishers won Amazon gift cards.
- Worked with cybersecurity professionals to keep the content accurate and high quality.

## The CTF dashboard
A practice Capture the Flag platform built from that challenge suite and my own platform prototypes, so students can keep practicing on their own or in a lab.

**Stack:** One self-contained HTML page with vanilla JS. Flags are checked against SHA-256 hashes with Web Crypto. Progress is stored in localStorage. Light and dark themes.

### Features
- Players sign in with a name only (no passwords). Several students can share one lab computer.
- 30 challenges in 6 categories (Warm ups, Cryptography, Web, Reverse engineering, Networking, Forensics). Difficulty sets the points: easy 10, medium 20, hard 30.
- Category filter and a progress bar per category. Challenge cards expand inline with the challenge material, a hint, and flag submission (`CTF{...}`, not case-sensitive).
- 3 attempts per challenge, then it locks until an instructor unlocks it.
- Interactive labs: login form (client-side check), cookie editor, mini browser for robots.txt, SQL-injection login, JWT `alg:none` forgery, ltrace'd password checker, netcat session.
- Leaderboard of the players in this browser.
- Instructor view: totals, per-player solved/attempts/locked with Unlock and Reset, the 10 hardest challenges by solve rate, a recent-attempts log, and Copy results as CSV for Excel/Sheets.

### Instructor access
- Students never see the Instructor view tab, and its actions refuse to run outside an instructor session.
- Instructors sign in from the start screen with a passcode (minimum 8 characters), set in each browser before students arrive.
- The passcode is stored only as a salted PBKDF2-SHA256 hash (210,000 iterations), never in plain text.
- 5 wrong tries lock instructor sign-in for 5 minutes. The session ends on sign-out or page reload.
- "Change passcode" sits inside the instructor panel and requires the current passcode.

### Challenge quality review
While building it I audited the prototype challenges: fixed ciphers that didn't decode (Atbash, Vigenère, XOR, RSA, Caesar, a reversed string), removed files that printed the flag outright, and replaced links to missing pcap/wav/zip/binary files with in-page material.

### Limitations
It all runs in the browser, so someone with DevTools who clears site data can wipe the passcode (along with every player's progress). Real protection needs a server, for example Django with hashed passwords.
