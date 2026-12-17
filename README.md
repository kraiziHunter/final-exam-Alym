# Final Exam Part 2 — Recursion Lab

**Live App:** https://alym-recursion-lab-2026.web.app  
**Self-Tests:** https://alym-recursion-lab-2026.web.app/tests.html

---

## My Card
- **Student:** Alym Abylkasymov (No. 9)
- **Project:** 4. Recursion Lab
- **Theme:** Pastel School (soft purple, pink) + Pixo Retro Pixel-Art UI
- **Data Topic:** 4. Binary form and palindrome
- **Special Rule:** 3. Trace shows 50 lines + More button

---

## Concept Map (Idea -> Where in Code)
| Concept | Where in Code |
| --- | --- |
| Pure recursion (no loops) | `logic.js` -> `runPlainBinary`, `runPlainPalindrome`, `repeatStr` |
| Memoization with closure cache | `logic.js` -> `createMemoizedBinary`, `createMemoizedPalindrome` |
| Input validation & friendly "too big" error | `logic.js` -> `validateBinaryInput`, `validatePalindromeInput` |
| Call trace pagination (50 lines + More button) | `logic.js` -> `sliceTrace` + `app.js` -> `renderTrace` & `#more-trace-btn` |
| Plain vs. Memoized calls & timing comparison | `logic.js` -> `measureRun`, `createLabEngine` + `index.html` -> `.compare-grid` |
| Database persistence (`runs` collection via Firebase Firestore) | `app.js` -> `saveRunToFirebase`, `loadHistory` |
| Language switcher (`RU / EN / KY`) | `index.html` -> `#lang-select` + `app.js` -> `TRANSLATIONS`, `applyTranslations` |
| UI states (loading, empty, error, success) | `app.js` -> `showBanner`, `#history-loading`, `#history-empty` |
| 5 automated self-tests | `tests.html` |

---

## Firebase Setup
- **Project ID:** `alym-recursion-lab-2026`
- **Hosting:** `firebase.json` serves static root (`.`) on `https://alym-recursion-lab-2026.web.app`.
- **Database:** Cloud Firestore `(default)` in `eur3` with collection `runs`.
- **Security Rules:** `firestore.rules` validates all fields of `runs` on `create`, allows `read`, and denies `update`/`delete` and all other collections. Only the public Firebase Web SDK config is in `app.js` (no passwords or `service_role` keys).

---

## AI Log
### 3 Prompts Used
1. *"Create `logic.js` for Recursion Lab with binary conversion and palindrome check using only recursion (no loops), closure-based memoization, friendly oversized input errors, and 50-line trace slicing."*
2. *"Add a RU / EN / KY language switcher, create a Firebase project with Firestore and Hosting, and deploy the app."*
3. *"Redesign the CSS/HTML into a cute retro pixel-art aesthetic (Pixo style) with pixel fonts, crisp borders, hard shadows, and a pixel ghost mascot while keeping all logic and responsiveness."*

### 1 Mistake of the AI
- In the first version of `validatePalindromeInput` in `logic.js`, the normalization regex `/[^a-z0-9а-яё]/gi` stripped Kyrgyz letters (`ө`, `ү`, `ң`) and the Firestore write lacked a timeout when the database wasn't initialized yet. Fixed by switching to Unicode property escapes `/[^\p{L}\p{N}]/gu` and wrapping Firestore calls in `withTimeout(...)`.
