# Competition Training Quiz

Static St John trauma-case training app backed by Firebase Authentication and Cloud Firestore.

## Features

- Google sign-in for students and trainers
- First-login team selection
- Published weekly quiz sets
- Dimension-based scoring and feedback
- Weekly leaderboard using each student's best attempt
- Trainer question bank and quiz publishing dashboard
- Local demo fallback when Firebase is unavailable

## Pages

- `index.html` — student sign-in and dashboard
- `quiz.html` — quiz runner and results
- `leaderboard.html` — weekly leaderboard
- `admin.html` — trainer question bank and quiz-set management

## Run locally

```powershell
python -m http.server 8766 --bind 127.0.0.1
```

Open `http://localhost:8766/`. Firebase setup and shared-rule deployment notes are in [FIREBASE_SETUP.md](FIREBASE_SETUP.md).

## Firebase

The frontend connects to the existing `tccd-942b9` Firebase project. Firebase Web configuration is intentionally public; no service-account key or private credential belongs in this repository.
