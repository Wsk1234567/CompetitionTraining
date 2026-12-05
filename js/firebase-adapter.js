/* Firebase adapter for the static quiz app.
 * Keeps the page-facing Auth and Store APIs stable while using Firebase Auth
 * and Firestore when js/firebase-config.js is configured.
 */
(function () {
  const LocalAuth = window.Auth;
  const LocalStore = window.Store;

  if (!window.QUIZ_FIREBASE_ENABLED) {
    if (!LocalStore.ready) LocalStore.ready = function () { return Promise.resolve(); };
    window.FirebaseMode = { enabled: false, label: "Local demo" };
    return;
  }

  const auth = firebase.auth();
  const db = firebase.firestore();
  const provider = new firebase.auth.GoogleAuthProvider();
  const trainerEmails = (window.QUIZ_TRAINER_EMAILS || []).map(function (email) {
    return String(email).trim().toLowerCase();
  });
  let session = null;
  let authResolved = false;
  let resolveAuth;
  const authReady = new Promise(function (resolve) { resolveAuth = resolve; });
  const cache = { questions: [], quizzes: [], scores: [], notes: [] };
  let storeReadyPromise = null;

  function now() { return Date.now(); }

  function isTrainerEmail(email) {
    return trainerEmails.indexOf(String(email || "").toLowerCase()) >= 0;
  }

  function cleanUserDoc(raw, firebaseUser) {
    raw = raw || {};
    return {
      uid: firebaseUser.uid,
      email: firebaseUser.email || raw.email || "",
      name: raw.name || firebaseUser.displayName || firebaseUser.email || "Student",
      picture: raw.picture || firebaseUser.photoURL || "",
      role: raw.role === "trainer" && isTrainerEmail(firebaseUser.email) ? "trainer" : "student",
      className: raw.className || ""
    };
  }

  async function loadSession(firebaseUser) {
    if (!firebaseUser) {
      session = null;
      return null;
    }

    const ref = db.collection("users").doc(firebaseUser.uid);
    const snap = await ref.get();
    const existing = snap.exists ? snap.data() : null;
    const next = cleanUserDoc(existing, firebaseUser);

    if (!snap.exists) {
      next.role = isTrainerEmail(firebaseUser.email) ? "trainer" : "student";
      await ref.set(Object.assign({}, next, { createdAt: now() }));
      next.isNew = true;
    } else {
      await ref.set({
        email: next.email,
        name: next.name,
        picture: next.picture,
        role: next.role
      }, { merge: true });
      next.isNew = false;
    }

    session = next;
    return session;
  }

  auth.onAuthStateChanged(function (firebaseUser) {
    loadSession(firebaseUser).catch(function (error) {
      console.error("Firebase session load failed", error);
      session = null;
    }).finally(function () {
      if (!authResolved) {
        authResolved = true;
        resolveAuth();
      }
    });
  });

  function authError(error) {
    if (!error) return "Sign-in failed.";
    if (error.code === "auth/popup-closed-by-user" || error.code === "auth/cancelled-popup-request") return "cancelled";
    if (error.code === "auth/unauthorized-domain") return "Add this domain in Firebase Authentication settings.";
    if (error.code === "auth/operation-not-allowed") return "Enable this sign-in method in Firebase Authentication.";
    if (error.code === "auth/invalid-credential" || error.code === "auth/wrong-password") return "Wrong email or password.";
    return error.message || "Sign-in failed.";
  }

  window.Auth = {
    ready: function () { return authReady; },
    current: function () { return session; },
    initials: LocalAuth.initials,
    signInWithGoogle: async function () {
      try {
        const credential = await auth.signInWithPopup(provider);
        const next = await loadSession(credential.user);
        storeReadyPromise = null;
        await ready();
        return { ok: true, user: next, isNew: !!next.isNew };
      } catch (error) {
        return { ok: false, error: authError(error) };
      }
    },
    signInWithPassword: async function (email, password) {
      try {
        const credential = await auth.signInWithEmailAndPassword(String(email || "").trim(), String(password || ""));
        const next = await loadSession(credential.user);
        if (!next || next.role !== "trainer") {
          await auth.signOut();
          session = null;
          return { ok: false, error: "This account is not on the trainer allowlist." };
        }
        storeReadyPromise = null;
        await ready();
        return { ok: true, user: next };
      } catch (error) {
        return { ok: false, error: authError(error) };
      }
    },
    signOut: async function () {
      await auth.signOut();
      session = null;
      storeReadyPromise = null;
      cache.questions = [];
      cache.quizzes = [];
      cache.scores = [];
      cache.notes = [];
    },
    updateProfile: async function (patch) {
      if (!session) return null;
      const allowed = {};
      if (Object.prototype.hasOwnProperty.call(patch, "className")) allowed.className = String(patch.className || "");
      if (Object.prototype.hasOwnProperty.call(patch, "name")) allowed.name = String(patch.name || "");
      if (Object.prototype.hasOwnProperty.call(patch, "picture")) allowed.picture = String(patch.picture || "");
      await db.collection("users").doc(session.uid).set(allowed, { merge: true });
      session = Object.assign({}, session, allowed, { isNew: false });
      return session;
    }
  };

  function byCreatedDesc(a, b) { return (b.createdAt || 0) - (a.createdAt || 0); }
  function reportWrite(promise, label) {
    promise.catch(function (error) {
      console.error(label + " failed", error);
      if (window.UI) UI.toast(label + " failed. Check your connection or permissions.");
    });
  }
  function replaceById(list, rec, newestFirst) {
    const index = list.findIndex(function (item) { return item.id === rec.id; });
    if (index >= 0) list[index] = rec;
    else newestFirst ? list.unshift(rec) : list.push(rec);
    return rec;
  }
  function removeById(list, id) {
    const index = list.findIndex(function (item) { return item.id === id; });
    if (index >= 0) list.splice(index, 1);
  }
  function collectionData(snapshot) {
    return snapshot.docs.map(function (doc) { return Object.assign({ id: doc.id }, doc.data()); });
  }

  async function loadStore() {
    await authReady;
    if (!session) {
      cache.questions = [];
      cache.quizzes = [];
      cache.scores = [];
      cache.notes = [];
      return;
    }
    const notesQuery = session.role === "trainer"
      ? db.collection("notes")
      : db.collection("notes").where("status", "==", "published");
    const results = await Promise.all([
      db.collection("questions").get(),
      db.collection("quizzes").get(),
      db.collection("scores").get(),
      notesQuery.get()
    ]);
    cache.questions = collectionData(results[0]);
    cache.quizzes = collectionData(results[1]);
    cache.scores = collectionData(results[2]).sort(function (a, b) { return (a.createdAt || 0) - (b.createdAt || 0); });
    cache.notes = collectionData(results[3]);

    if (!cache.questions.length && session.role === "trainer" && (window.SEED_QUESTIONS || []).length) {
      const batch = db.batch();
      cache.questions = window.SEED_QUESTIONS.map(function (question) {
        const rec = Object.assign({}, question);
        const ref = db.collection("questions").doc(rec.id);
        batch.set(ref, rec);
        return rec;
      });
      await batch.commit();
    }
  }

  function ready() {
    if (!storeReadyPromise) storeReadyPromise = loadStore().catch(function (error) {
      storeReadyPromise = null;
      console.error("Firestore load failed", error);
      throw error;
    });
    return storeReadyPromise;
  }

  function getQuestions(includeInactive) {
    const list = cache.questions.slice();
    return includeInactive ? list : list.filter(function (q) { return q.active !== false; });
  }
  function getQuestion(id) { return cache.questions.find(function (q) { return q.id === id; }) || null; }
  function saveQuestion(question) {
    const rec = Object.assign({}, question);
    if (!rec.id) rec.id = LocalStore.uid("q");
    replaceById(cache.questions, rec, true);
    reportWrite(db.collection("questions").doc(rec.id).set(rec), "Save question");
    return rec;
  }
  function deleteQuestion(id) {
    removeById(cache.questions, id);
    reportWrite(db.collection("questions").doc(id).delete(), "Delete question");
    return true;
  }
  function toggleQuestion(id) {
    const question = getQuestion(id);
    if (!question) return null;
    question.active = question.active === false;
    reportWrite(db.collection("questions").doc(id).update({ active: question.active }), "Update question");
    return question;
  }

  function getQuizzes() { return cache.quizzes.slice().sort(byCreatedDesc); }
  function getQuiz(id) { return cache.quizzes.find(function (quiz) { return quiz.id === id; }) || null; }
  function saveQuiz(quiz) {
    const rec = Object.assign({}, quiz);
    if (!rec.id) {
      rec.id = LocalStore.uid("quiz");
      rec.createdAt = now();
    }
    rec.updatedAt = now();
    replaceById(cache.quizzes, rec, false);
    reportWrite(db.collection("quizzes").doc(rec.id).set(rec), "Save quiz");
    return rec;
  }
  function deleteQuiz(id) {
    removeById(cache.quizzes, id);
    reportWrite(db.collection("quizzes").doc(id).delete(), "Delete quiz");
    return true;
  }
  function setQuizStatus(id, status, publishOn) {
    const quiz = getQuiz(id);
    if (!quiz) return null;
    quiz.status = status;
    if (publishOn !== undefined) quiz.publishOn = publishOn || null;
    quiz.updatedAt = now();
    if (status === "published") {
      quiz.publishedAt = now();
      cache.quizzes.forEach(function (other) {
        if (other.id !== id && other.status === "published") other.status = "draft";
      });
      const batch = db.batch();
      cache.quizzes.forEach(function (item) {
        if (item.id === id || item.status === "draft") batch.set(db.collection("quizzes").doc(item.id), item, { merge: true });
      });
      reportWrite(batch.commit(), "Publish quiz");
    } else {
      reportWrite(db.collection("quizzes").doc(id).set(quiz, { merge: true }), "Update quiz");
    }
    return quiz;
  }
  function syncScheduled() {
    const today = new Date().toISOString().slice(0, 10);
    const due = cache.quizzes.filter(function (quiz) {
      return quiz.status === "scheduled" && quiz.publishOn && quiz.publishOn <= today;
    }).sort(function (a, b) { return String(b.publishOn).localeCompare(String(a.publishOn)); });
    if (!due.length) return false;
    const live = due[0];
    cache.quizzes.forEach(function (quiz) {
      if (quiz.id === live.id) {
        quiz.status = "published";
        quiz.publishedAt = quiz.publishedAt || now();
      } else if (quiz.status === "published" || due.indexOf(quiz) >= 0) {
        quiz.status = "draft";
      }
    });
    if (session && session.role === "trainer") {
      const batch = db.batch();
      cache.quizzes.forEach(function (quiz) { batch.set(db.collection("quizzes").doc(quiz.id), quiz, { merge: true }); });
      reportWrite(batch.commit(), "Activate scheduled quiz");
    }
    return true;
  }
  function getPublishedQuiz() {
    syncScheduled();
    return cache.quizzes.find(function (quiz) { return quiz.status === "published"; }) || null;
  }
  function getQuizQuestions(quiz) {
    const published = quiz || getPublishedQuiz();
    if (published && published.questionIds && published.questionIds.length) {
      return published.questionIds.map(getQuestion).filter(function (q) { return q && q.active !== false; });
    }
    return getQuestions();
  }

  function saveScore(entry) {
    const rec = Object.assign({ id: LocalStore.uid("sc"), createdAt: now() }, entry);
    cache.scores.push(rec);
    reportWrite(db.collection("scores").doc(rec.id).set(rec), "Save score");
    return rec;
  }
  function getScores(week) {
    return cache.scores.filter(function (score) { return !week || score.week === week; });
  }
  function getLeaderboard(week) {
    const best = {};
    getScores(week).forEach(function (score) {
      const current = best[score.studentId];
      if (!current || score.score > current.score || (score.score === current.score && score.durationMs < current.durationMs)) best[score.studentId] = score;
    });
    return Object.keys(best).map(function (id) { return best[id]; }).sort(function (a, b) {
      return b.score !== a.score ? b.score - a.score : (a.durationMs || 0) - (b.durationMs || 0);
    });
  }
  function getStudentStats(studentId) {
    const scores = getScores().filter(function (score) { return score.studentId === studentId; });
    if (!scores.length) return { attempts: 0, best: 0, average: 0, lastWeek: null };
    const best = Math.max.apply(null, scores.map(function (score) { return score.score; }));
    const average = Math.round(scores.reduce(function (sum, score) { return sum + score.score; }, 0) / scores.length);
    const last = scores[scores.length - 1];
    return { attempts: scores.length, best: best, average: average, lastWeek: last.week, lastScore: last.score };
  }
  function getWeeks() {
    const found = {};
    cache.scores.forEach(function (score) { found[score.week] = true; });
    found[LocalStore.weekKey()] = true;
    return Object.keys(found).sort().reverse();
  }

  function getNotes(includeAll) {
    const list = cache.notes.slice().sort(byCreatedDesc);
    return includeAll ? list : list.filter(function (n) { return n.status === "published"; });
  }
  function getNote(id) { return cache.notes.find(function (n) { return n.id === id; }) || null; }
  async function saveNote(note) {
    const rec = Object.assign({}, note);
    if (!rec.id) {
      rec.id = LocalStore.uid("note");
      rec.createdAt = now();
    }
    rec.updatedAt = now();
    await db.collection("notes").doc(rec.id).set(rec);
    replaceById(cache.notes, rec, true);
    return rec;
  }
  async function deleteNote(id) {
    const note = getNote(id);
    if (!note) return false;
    const docRef = db.collection("notes").doc(id);
    note.status = "hidden";
    note.updatedAt = now();
    await docRef.update({ status: "hidden", updatedAt: note.updatedAt });
    if (note.storagePath && typeof firebase !== "undefined" && firebase.storage) {
      try {
        await firebase.storage().ref().child(note.storagePath).delete();
      } catch (error) {
        if (!error || error.code !== "storage/object-not-found") throw error;
      }
    }
    await docRef.delete();
    removeById(cache.notes, id);
    return true;
  }
  async function setNoteStatus(id, status, title) {
    const note = getNote(id);
    if (!note) return null;
    note.status = status;
    if (title !== undefined && title !== null) note.title = String(title);
    if (status === "published" && !note.publishedAt) note.publishedAt = now();
    note.updatedAt = now();
    await db.collection("notes").doc(id).set(note, { merge: true });
    return note;
  }

  async function submitNote(file, note) {
    if (!file) throw new Error("No file");
    if (typeof firebase === "undefined" || !firebase.storage) {
      return LocalStore.submitNote(file, note);
    }
    if (!session) throw new Error("Sign in before uploading.");
    if (file.size > 20 * 1024 * 1024) throw new Error("Files must be smaller than 20 MB.");

    const id = LocalStore.uid("note");
    const safeName = String(file.name || "note").replace(/[^\w.\-]+/g, "_");
    const path = "notes/" + session.uid + "/" + id + "/" + safeName;
    const stamp = now();
    const rec = Object.assign({}, note, {
      id: id,
      title: String(note.title || file.name.replace(/\.[^.]+$/, "")),
      remark: String(note.remark || ""),
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type || "",
      fileUrl: "",
      storagePath: path,
      uploaderUid: session.uid,
      uploaderName: session.name,
      uploaderTeam: session.className || "",
      status: "pending",
      createdAt: stamp,
      updatedAt: stamp
    });
    const docRef = db.collection("notes").doc(id);
    const storageRef = firebase.storage().ref().child(path);

    await docRef.set(rec);
    try {
      await storageRef.put(file, { contentType: file.type || "application/octet-stream" });
      rec.fileUrl = await storageRef.getDownloadURL();
      rec.updatedAt = now();
      await docRef.update({ fileUrl: rec.fileUrl, updatedAt: rec.updatedAt });
      replaceById(cache.notes, rec, true);
      return rec;
    } catch (error) {
      try { await storageRef.delete(); } catch (cleanupError) { /* object may not exist */ }
      try { await docRef.delete(); } catch (cleanupError) { /* keep original error */ }
      throw error;
    }
  }

  window.Store = Object.assign({}, LocalStore, {
    ready: ready,
    getQuestions: getQuestions,
    getQuestion: getQuestion,
    saveQuestion: saveQuestion,
    deleteQuestion: deleteQuestion,
    toggleQuestion: toggleQuestion,
    getQuizzes: getQuizzes,
    getQuiz: getQuiz,
    saveQuiz: saveQuiz,
    deleteQuiz: deleteQuiz,
    setQuizStatus: setQuizStatus,
    syncScheduled: syncScheduled,
    getPublishedQuiz: getPublishedQuiz,
    getQuizQuestions: getQuizQuestions,
    getNotes: getNotes,
    getNote: getNote,
    saveNote: saveNote,
    deleteNote: deleteNote,
    setNoteStatus: setNoteStatus,
    submitNote: submitNote,
    saveScore: saveScore,
    getScores: getScores,
    getLeaderboard: getLeaderboard,
    getStudentStats: getStudentStats,
    getWeeks: getWeeks
  });
  window.FirebaseMode = { enabled: true, label: "Firebase" };
})();
