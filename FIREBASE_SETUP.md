# Firebase setup — St John Trauma Quiz

The app is connected to the existing Firebase project `tccd-942b9` and runs in two modes:

- **Local demo:** works immediately with localStorage and the mock Google chooser.
- **Firebase:** activates automatically after valid Firebase Web app settings are added.

## 1. Existing project

The Web app settings and trainer account are shared with `DivisionMemberSystem`. No new Firebase project is required.

Confirm **Authentication > Sign-in method > Google** is enabled. Email/Password is optional; Google is the primary trainer sign-in.

## 2. Add the project settings

The current Web configuration is already in `js/firebase-config.js`. Add any future trainer's lowercase Google account to `QUIZ_TRAINER_EMAILS`.

Add the same future trainer account to the quiz checks in the shared Firestore rules. If there are multiple trainers, use a list, for example:

```text
request.auth.token.email in ['trainer1@example.com', 'trainer2@example.com']
```

The allowlist is deliberate: visiting `admin.html` never upgrades a student to trainer.

## 3. Deploy the shared rules

The quiz rules have been merged into `DivisionMemberSystem/src/promotion.firestore.rules`, preserving the existing Promotion rules. `DivisionMemberSystem/firebase.quiz.json` points Firebase CLI at that combined file. Do not deploy the quiz-only `firestore.rules` file to the shared project.

```powershell
cd "C:\Users\wskan\Documents\ChatGPT\Excel\DivisionMemberSystem"
npx firebase-tools login
npx firebase-tools deploy --only firestore:rules --project tccd-942b9 --config firebase.quiz.json
```

Hosting is intentionally separate because deploying to the shared project's default Hosting site could replace another app. Choose a dedicated Hosting site or use the existing website host before publishing the Quiz frontend.

For local Firebase-mode testing, serve the folder over HTTP:

```powershell
python -m http.server 8766 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8766/`. Add `127.0.0.1` and the deployed Hosting domain to **Authentication > Settings > Authorized domains** if required.

## 4. First data seed

Sign in to `admin.html` with an allowlisted trainer account. If the Firestore `questions` collection is empty, the 15 bundled questions are imported automatically. Create and publish a quiz set before students begin.

Collections used:

- `users/{uid}` — profile, role, team
- `questions/{id}` — question bank
- `quizzes/{id}` — draft/scheduled/published quiz sets
- `scores/{id}` — attempts and leaderboard data
- `notes/{id}` — shared study notes (students upload, trainer titles + publishes)

Storage folder `notes/{uid}/{noteId}/{fileName}` holds uploaded note files. The Firestore document is created as `pending` before upload so Storage Rules can verify its owner and status.

After the default Storage bucket exists, deploy `storage.rules` from the Quiz app folder:

```powershell
cd "C:\Users\wskan\XiaomiMiMoProjects\Competitors Training Online\output\quiz-app"
npx firebase-tools deploy --only storage --project tccd-942b9
```

Do not deploy this folder's standalone `firestore.rules` over the shared project; Firestore must continue to use the merged rules described in section 3.

## 5. Acceptance check

- Trainer sign-in imports seed questions on an empty database.
- Trainer creates a quiz set and publishes it.
- Student Google sign-in asks for a team on first use.
- Student completes the quiz and sees the score on the weekly leaderboard.
- Refreshing the page keeps the Firebase session and data.
- A non-allowlisted account cannot write questions or quizzes.
