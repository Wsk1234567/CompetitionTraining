/*
 * Shared Firebase Web app configuration from DivisionMemberSystem.
 * If these values are replaced with placeholders, the quiz falls back to demo mode.
 */
window.QUIZ_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAsMzLjida53olQ7np67h0p3GF-sTMobU0",
  authDomain: "tccd-942b9.firebaseapp.com",
  projectId: "tccd-942b9",
  appId: "1:72646813761:web:08618d79ecb385cd5ebec0"
};

/* Only these Google accounts may become trainers. Use lowercase emails. */
window.QUIZ_TRAINER_EMAILS = [
  "sttjjj1234@gmail.com",
  "wskang1230@gmail.com"
];

window.QUIZ_FIREBASE_ENABLED = (function () {
  const config = window.QUIZ_FIREBASE_CONFIG || {};
  const configured =
    config.apiKey &&
    config.projectId &&
    config.apiKey.indexOf("REPLACE_WITH_") !== 0 &&
    config.projectId.indexOf("REPLACE_WITH_") !== 0;

  if (!configured || !window.firebase) return false;
  if (!firebase.apps.length) firebase.initializeApp(config);
  return true;
})();
