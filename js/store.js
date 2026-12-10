/* St John Trauma Quiz — data store
 * localStorage-backed now; swap internals for Firebase later
 * without touching page code.
 */
(function () {
  const KEY = "sja_trauma_quiz_v1";
  const SESSION_KEY = "sja_trauma_session_v1";

  // Trainer backend credentials (mock — replace with Firebase Auth later)
  const TRAINER = { username: "trainer", password: "stjohn2026" };

  function weekKey(d) {
    const date = d ? new Date(d) : new Date();
    const tmp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = tmp.getUTCDay() || 7;
    tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
    return tmp.getUTCFullYear() + "-W" + String(weekNo).padStart(2, "0");
  }

  function weekLabel(key) {
    // "2026-W49" -> "Week 49 · 2026"
    const m = String(key).match(/^(\d{4})-W(\d{2})$/);
    return m ? "Week " + Number(m[2]) + " · " + m[1] : String(key);
  }

  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      console.warn("store read failed", e);
      return null;
    }
  }

  function write(db) {
    localStorage.setItem(KEY, JSON.stringify(db));
    return db;
  }

  function ensure() {
    let db = read();
    if (!db) {
      db = {
        questions: (window.SEED_QUESTIONS || []).map(function (q) { return Object.assign({}, q); }),
        students: [], // {id, name, className}
        scores: []    // {id, studentId, name, className, week, score, total, correct, durationMs, dims, createdAt}
      };
      write(db);
    }
    if (!db.questions) db.questions = [];
    if (!db.students) db.students = [];
    if (!db.scores) db.scores = [];
    if (!db.quizzes) db.quizzes = [];
    if (!db.notes) db.notes = [];
    return db;
  }

  function uid(prefix) {
    return (prefix || "id") + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  /* ---------- Questions ---------- */
  function getQuestions(includeInactive) {
    const db = ensure();
    return includeInactive ? db.questions.slice() : db.questions.filter(function (q) { return q.active !== false; });
  }

  function getQuestion(id) {
    return ensure().questions.find(function (q) { return q.id === id; }) || null;
  }

  function saveQuestion(q) {
    const db = ensure();
    const idx = db.questions.findIndex(function (x) { return x.id === q.id; });
    const rec = Object.assign({}, q);
    if (!rec.id) rec.id = uid("q");
    if (idx >= 0) db.questions[idx] = rec;
    else db.questions.unshift(rec);
    write(db);
    return rec;
  }

  function deleteQuestion(id) {
    const db = ensure();
    db.questions = db.questions.filter(function (q) { return q.id !== id; });
    write(db);
    return true;
  }

  function toggleQuestion(id) {
    const db = ensure();
    const q = db.questions.find(function (x) { return x.id === id; });
    if (!q) return null;
    q.active = q.active === false ? true : false;
    write(db);
    return q;
  }

  /* ---------- Session (mock auth) ---------- */
  function getSession() {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  function setSession(sess) {
    if (!sess) sessionStorage.removeItem(SESSION_KEY);
    else sessionStorage.setItem(SESSION_KEY, JSON.stringify(sess));
    return sess;
  }

  function loginStudent(name, className) {
    const cleanName = String(name || "").trim();
    const cleanClass = String(className || "").trim();
    if (!cleanName || !cleanClass) return { ok: false, error: "Please enter your name and class." };
    const db = ensure();
    let student = db.students.find(function (s) {
      return s.name.toLowerCase() === cleanName.toLowerCase() && s.className === cleanClass;
    });
    if (!student) {
      student = { id: uid("s"), name: cleanName, className: cleanClass };
      db.students.push(student);
      write(db);
    }
    const sess = { role: "student", id: student.id, name: student.name, className: student.className };
    setSession(sess);
    return { ok: true, session: sess };
  }

  function loginTrainer(username, password) {
    if (
      String(username || "").trim().toLowerCase() === TRAINER.username &&
      String(password || "") === TRAINER.password
    ) {
      const sess = { role: "trainer", name: "Trainer" };
      setSession(sess);
      return { ok: true, session: sess };
    }
    return { ok: false, error: "Wrong username or password." };
  }

  function logout() {
    setSession(null);
  }

  function requireRole(role) {
    const sess = getSession();
    if (!sess || sess.role !== role) return null;
    return sess;
  }

  /* ---------- Scores / leaderboard ---------- */
  function saveScore(entry) {
    const db = ensure();
    const rec = Object.assign({ id: uid("sc"), createdAt: Date.now() }, entry);
    db.scores.push(rec);
    write(db);
    return rec;
  }

  function getScores(week) {
    const db = ensure();
    return db.scores.filter(function (s) {
      return !week || s.week === week;
    });
  }

  function getLeaderboard(week) {
    const scores = getScores(week);
    // best score per student in that week
    const best = {};
    scores.forEach(function (s) {
      const cur = best[s.studentId];
      if (!cur || s.score > cur.score || (s.score === cur.score && s.durationMs < cur.durationMs)) {
        best[s.studentId] = s;
      }
    });
    return Object.keys(best)
      .map(function (k) { return best[k]; })
      .sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return (a.durationMs || 0) - (b.durationMs || 0);
      });
  }

  function getStudentStats(studentId) {
    const scores = getScores().filter(function (s) { return s.studentId === studentId; });
    if (!scores.length) {
      return { attempts: 0, best: 0, average: 0, lastWeek: null };
    }
    const best = Math.max.apply(null, scores.map(function (s) { return s.score; }));
    const avg = Math.round(scores.reduce(function (a, s) { return a + s.score; }, 0) / scores.length);
    const last = scores[scores.length - 1];
    return { attempts: scores.length, best: best, average: avg, lastWeek: last.week, lastScore: last.score };
  }

  function getWeeks() {
    const db = ensure();
    const set = {};
    db.scores.forEach(function (s) { set[s.week] = true; });
    const list = Object.keys(set);
    const current = weekKey();
    if (list.indexOf(current) < 0) list.push(current);
    return list.sort().reverse();
  }

  /* ---------- Quiz sets (named quizzes with publish state) ---------- */
  // status: draft (held) | scheduled | published | archived
  // publishOn: 'YYYY-MM-DD' (optional; used when status=scheduled)

  function getQuizzes() {
    const db = ensure();
    return db.quizzes.slice().sort(function (a, b) {
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }

  function getQuiz(id) {
    return ensure().quizzes.find(function (q) { return q.id === id; }) || null;
  }

  function saveQuiz(quiz) {
    const db = ensure();
    const rec = Object.assign({}, quiz);
    if (!rec.id) {
      rec.id = uid("quiz");
      rec.createdAt = Date.now();
    }
    rec.updatedAt = Date.now();
    const idx = db.quizzes.findIndex(function (x) { return x.id === rec.id; });
    if (idx >= 0) db.quizzes[idx] = rec;
    else db.quizzes.push(rec);
    write(db);
    return rec;
  }

  function deleteQuiz(id) {
    const db = ensure();
    db.quizzes = db.quizzes.filter(function (q) { return q.id !== id; });
    write(db);
    return true;
  }

  function setQuizStatus(id, status, publishOn) {
    const db = ensure();
    const q = db.quizzes.find(function (x) { return x.id === id; });
    if (!q) return null;
    q.status = status;
    if (publishOn !== undefined) q.publishOn = publishOn || null;
    if (status === "published") {
      q.publishedAt = Date.now();
      // only one published quiz at a time — demote the others to draft
      db.quizzes.forEach(function (other) {
        if (other.id !== q.id && other.status === "published") {
          other.status = "draft";
        }
      });
    }
    q.updatedAt = Date.now();
    write(db);
    return q;
  }

  // Auto-promote scheduled quizzes whose date has arrived
  function syncScheduled() {
    const db = ensure();
    const today = new Date().toISOString().slice(0, 10);
    let changed = false;
    db.quizzes.forEach(function (q) {
      if (q.status === "scheduled" && q.publishOn && q.publishOn <= today) {
        q.status = "published";
        q.publishedAt = Date.now();
        changed = true;
      }
    });
    if (changed) {
      const pubs = db.quizzes.filter(function (q) { return q.status === "published"; });
      if (pubs.length > 1) {
        pubs.sort(function (a, b) { return (b.publishedAt || 0) - (a.publishedAt || 0); });
        for (let i = 1; i < pubs.length; i++) pubs[i].status = "draft";
      }
      write(db);
    }
    return changed;
  }

  function getPublishedQuiz() {
    syncScheduled();
    return ensure().quizzes.find(function (q) { return q.status === "published"; }) || null;
  }

  // Questions the student should draw from right now
  function getQuizQuestions(quiz) {
    const published = quiz || getPublishedQuiz();
    if (published && published.questionIds && published.questionIds.length) {
      return published.questionIds
        .map(function (id) { return getQuestion(id); })
        .filter(function (q) { return q && q.active !== false; });
    }
    // fallback: all active questions
    return getQuestions();
  }

  /* ---------- Notes (shared study notes) ---------- */
  // status: pending | published | hidden
  function detectNoteFileType(driveUrl, title) {
    const url = String(driveUrl || "");
    const name = String(title || "");
    if (/^https:\/\/docs\.google\.com\/presentation\/d\//i.test(url)) return "PPT";
    if (/\.(ppt|pptx)(?:\s|$|[?#])/i.test(name + " " + url)) return "PPT";
    return "PDF";
  }

  function getNotes(includeAll) {
    const list = ensure().notes.slice().sort(function (a, b) {
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
    return includeAll ? list : list.filter(function (n) { return n.status === "published"; });
  }

  function getNote(id) {
    return ensure().notes.find(function (n) { return n.id === id; }) || null;
  }

  function saveNote(note) {
    const db = ensure();
    const rec = Object.assign({}, note);
    if (!rec.id) {
      rec.id = uid("note");
      rec.createdAt = Date.now();
    }
    rec.updatedAt = Date.now();
    const idx = db.notes.findIndex(function (x) { return x.id === rec.id; });
    if (idx >= 0) db.notes[idx] = rec;
    else db.notes.unshift(rec);
    write(db);
    return rec;
  }

  function deleteNote(id) {
    const db = ensure();
    db.notes = db.notes.filter(function (n) { return n.id !== id; });
    write(db);
    return true;
  }

  function setNoteStatus(id, status, title, chapter, chapterOrder, itemOrder, file) {
    const db = ensure();
    const n = db.notes.find(function (x) { return x.id === id; });
    if (!n) return null;
    n.status = status;
    if (title !== undefined && title !== null) n.title = String(title);
    if (chapter !== undefined && chapter !== null) n.chapter = String(chapter);
    if (chapterOrder !== undefined && chapterOrder !== null) n.chapterOrder = Number(chapterOrder);
    if (itemOrder !== undefined && itemOrder !== null) n.itemOrder = Number(itemOrder);
    if (file && file.driveUrl) {
      const driveUrl = String(file.driveUrl).trim();
      if (!/^https:\/\/(drive|docs)\.google\.com\//i.test(driveUrl)) throw new Error("Enter a valid Google Drive sharing link.");
      n.driveUrl = driveUrl;
      n.fileType = file.fileType === "PPT" || file.fileType === "PDF" ? file.fileType : detectNoteFileType(driveUrl, n.title);
    }
    if (status === "published" && !n.publishedAt) n.publishedAt = Date.now();
    n.updatedAt = Date.now();
    write(db);
    return n;
  }

  // Local demo only: small files kept as data URLs in localStorage
  function uploadNoteFile(file) {
    return new Promise(function (resolve, reject) {
      if (!file) return reject(new Error("No file"));
      if (file.size > 1.2 * 1024 * 1024) {
        reject(new Error("Local demo accepts files up to about 1 MB. Use Firebase mode for bigger files."));
        return;
      }
      const reader = new FileReader();
      reader.onload = function () {
        resolve({
          fileUrl: String(reader.result || ""),
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type || ""
        });
      };
      reader.onerror = function () { reject(new Error("Could not read file")); };
      reader.readAsDataURL(file);
    });
  }

  function submitNoteLink(note) {
    const rec = Object.assign({}, note, {
      fileType: note && (note.fileType === "PPT" || note.fileType === "PDF") ? note.fileType : detectNoteFileType(note && note.driveUrl, note && note.title),
      status: "pending"
    });
    return Promise.resolve(saveNote(rec));
  }

  window.Store = {
    weekKey: weekKey,
    weekLabel: weekLabel,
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
    detectNoteFileType: detectNoteFileType,
    uploadNoteFile: uploadNoteFile,
    submitNoteLink: submitNoteLink,
    getSession: getSession,
    setSession: setSession,
    loginStudent: loginStudent,
    loginTrainer: loginTrainer,
    logout: logout,
    requireRole: requireRole,
    saveScore: saveScore,
    getScores: getScores,
    getLeaderboard: getLeaderboard,
    getStudentStats: getStudentStats,
    getWeeks: getWeeks,
    uid: uid
  };

  /* ---------- Shared UI helpers ---------- */
  window.UI = {
    toast: function (msg) {
      let el = document.querySelector(".toast");
      if (!el) {
        el = document.createElement("div");
        el.className = "toast";
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(function () {
        el.classList.remove("show");
      }, 2400);
    },
    initials: function (name) {
      return String(name || "?")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(function (p) { return p[0]; })
        .join("")
        .toUpperCase();
    },
    dimClass: function (dim) {
      if (dim === "roles") return "tag-roles";
      if (dim === "loop") return "tag-loop";
      if (dim === "gate") return "tag-gate";
      return "tag-primary";
    }
  };
})();
