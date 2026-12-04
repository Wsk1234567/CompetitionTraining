/* Google auth layer — mock for now.
 * Public API mirrors what Firebase Auth + Google provider will expose,
 * so pages can stay unchanged when the real SDK is wired in.
 *
 *   Auth.ready()                  -> Promise<void>
 *   Auth.signInWithGoogle(role)   -> Promise<{ok, user?, error?}>
 *   Auth.signOut()                -> Promise<void>
 *   Auth.current()                -> user | null
 *   Auth.updateProfile(patch)     -> Promise<user>
 *
 * user = { uid, email, name, picture, role, className, isNew }
 */
(function () {
  const USERS_KEY = "sja_auth_users_v1";
  const SESSION_KEY = "sja_auth_session_v1";

  // Demo Google accounts shown in the mock chooser.
  const DEMO_ACCOUNTS = [
    {
      uid: "g_alex_tan",
      email: "alex.tan@gmail.com",
      name: "Alex Tan",
      picture: "",
      color: "#1B3A6B"
    },
    {
      uid: "g_chloe_lim",
      email: "chloe.lim@gmail.com",
      name: "Chloe Lim",
      picture: "",
      color: "#C4891A"
    },
    {
      uid: "g_ryan_wong",
      email: "ryan.wong@gmail.com",
      name: "Ryan Wong",
      picture: "",
      color: "#0D7C6B"
    },
    {
      uid: "g_trainer_sja",
      email: "trainer.sja@gmail.com",
      name: "Trainer SJA",
      picture: "",
      color: "#D94B3D"
    }
  ];

  function readUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function writeUsers(list) {
    localStorage.setItem(USERS_KEY, JSON.stringify(list));
    return list;
  }

  function readSession() {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  function writeSession(u) {
    if (!u) sessionStorage.removeItem(SESSION_KEY);
    else sessionStorage.setItem(SESSION_KEY, JSON.stringify(u));
  }

  function initials(name) {
    return String(name || "?")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(function (p) { return p[0]; })
      .join("")
      .toUpperCase();
  }

  /* ---------- mock Google chooser UI ---------- */
  function ensureChooser() {
    if (document.getElementById("gchooser")) return;

    const wrap = document.createElement("div");
    wrap.className = "modal-backdrop";
    wrap.id = "gchooser";
    wrap.innerHTML =
      '<div class="modal gchooser-card" style="width:min(400px,100%)">' +
        '<div class="gchooser-head">' +
          '<svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">' +
            '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>' +
            '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>' +
            '<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>' +
            '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>' +
          '</svg>' +
          '<strong>Choose an account</strong>' +
        '</div>' +
        '<p class="gchooser-sub">to continue to <b>St John Trauma Quiz</b></p>' +
        '<div id="gchooser-list" class="gchooser-list"></div>' +
        '<button type="button" class="gchooser-other" id="gchooser-other">Use another account</button>' +
        '<p class="gchooser-note">Demo chooser — replaced by Google’s real popup when Firebase Auth is connected.</p>' +
      '</div>';

    document.body.appendChild(wrap);

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) closeChooser();
    });
    document.getElementById("gchooser-other").addEventListener("click", function () {
      showCustomForm();
    });
  }

  function closeChooser() {
    const el = document.getElementById("gchooser");
    if (el) el.classList.remove("show");
    if (window.__gchooserResolve) {
      window.__gchooserResolve(null);
      window.__gchooserResolve = null;
    }
  }

  function showChooser() {
    ensureChooser();
    const wrap = document.getElementById("gchooser");
    const list = document.getElementById("gchooser-list");
    list.innerHTML = DEMO_ACCOUNTS.map(function (a, i) {
      return (
        '<button type="button" class="gchooser-row" data-i="' + i + '">' +
          '<span class="gchooser-av" style="background:' + a.color + '">' + initials(a.name) + '</span>' +
          '<span class="gchooser-info">' +
            '<b>' + a.name + '</b>' +
            '<span>' + a.email + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join("");

    list.querySelectorAll(".gchooser-row").forEach(function (row) {
      row.addEventListener("click", function () {
        const acc = DEMO_ACCOUNTS[Number(row.getAttribute("data-i"))];
        wrap.classList.remove("show");
        if (window.__gchooserResolve) {
          window.__gchooserResolve({
            uid: acc.uid,
            email: acc.email,
            name: acc.name,
            picture: acc.picture
          });
          window.__gchooserResolve = null;
        }
      });
    });

    // reset custom form state if it was open
    const oldForm = document.getElementById("gchooser-form");
    if (oldForm) oldForm.remove();
    document.getElementById("gchooser-other").classList.remove("hidden");

    wrap.classList.add("show");
    return new Promise(function (resolve) {
      window.__gchooserResolve = resolve;
    });
  }

  function showCustomForm() {
    const wrap = document.getElementById("gchooser");
    document.getElementById("gchooser-other").classList.add("hidden");
    if (document.getElementById("gchooser-form")) return;

    const form = document.createElement("form");
    form.id = "gchooser-form";
    form.className = "mt-16";
    form.innerHTML =
      '<div class="field"><label>Name</label><input id="g-name" type="text" placeholder="Your name" required /></div>' +
      '<div class="field"><label>Email</label><input id="g-email" type="email" placeholder="you@gmail.com" required /></div>' +
      '<div class="btn-row"><button type="button" class="btn btn-ghost" id="g-back">Back</button>' +
      '<button type="submit" class="btn btn-primary">Continue</button></div>';

    document.querySelector("#gchooser .gchooser-card").appendChild(form);

    document.getElementById("g-back").addEventListener("click", function () {
      form.remove();
      document.getElementById("gchooser-other").classList.remove("hidden");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("g-name").value.trim();
      const email = document.getElementById("g-email").value.trim();
      if (!name || !email) return;
      const uid = "g_" + email.toLowerCase().replace(/[^a-z0-9]/g, "_");
      wrap.classList.remove("show");
      if (window.__gchooserResolve) {
        window.__gchooserResolve({ uid: uid, email: email, name: name, picture: "" });
        window.__gchooserResolve = null;
      }
    });
  }

  /* ---------- public API ---------- */
  function findUserByUid(uid) {
    return readUsers().find(function (u) { return u.uid === uid; }) || null;
  }

  function upsertUser(profile, role) {
    const users = readUsers();
    let u = users.find(function (x) { return x.uid === profile.uid; });
    if (!u) {
      u = {
        uid: profile.uid,
        email: profile.email,
        name: profile.name,
        picture: profile.picture || "",
        role: role,
        className: "",
        createdAt: Date.now(),
        isNew: true
      };
      users.push(u);
      writeUsers(users);
    } else {
      // keep role from first registration unless empty
      if (!u.role) u.role = role;
      u.name = profile.name || u.name;
      u.email = profile.email || u.email;
      u.isNew = false;
      writeUsers(users);
    }
    return u;
  }

  function signInWithGoogle(role) {
    return showChooser().then(function (profile) {
      if (!profile) return { ok: false, error: "cancelled" };
      const user = upsertUser(profile, role || "student");
      const sess = {
        uid: user.uid,
        email: user.email,
        name: user.name,
        picture: user.picture,
        role: user.role || role || "student",
        className: user.className || ""
      };
      writeSession(sess);
      return { ok: true, user: sess, isNew: !!user.isNew };
    });
  }

  function signOut() {
    writeSession(null);
    return Promise.resolve();
  }

  // Demo password fallback for trainer (replaced by Firebase later)
  function signInWithPassword(username, password) {
    const u = String(username || "").trim().toLowerCase();
    const p = String(password || "");
    if (u === "trainer" && p === "stjohn2026") {
      const user = upsertUser({
        uid: "g_trainer_sja",
        email: "trainer.sja@gmail.com",
        name: "Trainer SJA",
        picture: ""
      }, "trainer");
      const sess = {
        uid: user.uid,
        email: user.email,
        name: user.name,
        picture: user.picture,
        role: "trainer",
        className: ""
      };
      writeSession(sess);
      return { ok: true, user: sess };
    }
    return { ok: false, error: "Wrong username or password." };
  }

  function current() {
    return readSession();
  }

  function updateProfile(patch) {
    const sess = readSession();
    if (!sess) return Promise.resolve(null);
    const users = readUsers();
    const u = users.find(function (x) { return x.uid === sess.uid; });
    if (u) {
      Object.assign(u, patch);
      u.isNew = false;
      writeUsers(users);
    }
    const next = Object.assign({}, sess, patch);
    writeSession(next);
    return Promise.resolve(next);
  }

  function ready() {
    return Promise.resolve();
  }

  window.Auth = {
    ready: ready,
    signInWithGoogle: signInWithGoogle,
    signInWithPassword: signInWithPassword,
    signOut: signOut,
    current: current,
    updateProfile: updateProfile,
    initials: initials,
    _demoAccounts: DEMO_ACCOUNTS
  };
})();
