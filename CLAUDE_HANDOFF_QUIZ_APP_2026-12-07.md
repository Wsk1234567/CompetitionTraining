# Competition Training Quiz App — Claude 完整接手文档

> 最后核对日期：2026-12-07（Asia/Kuala_Lumpur）  
> 交接对象：Claude / 后续开发者  
> GitHub 仓库：<https://github.com/Wsk1234567/CompetitionTraining>  
> 线上网站：<https://wsk1234567.github.io/CompetitionTraining/>  
> Firebase project：`tccd-942b9`  
> 当前线上代码 commit：`6d03c46 Isolate quiz user profiles`

---

## 1. 先读这个：当前真实状态

这是一个已经连接 Firebase、通过 GitHub Pages 发布的纯前端 Quiz App。主要用途是 St John Ambulance competition training，包含：

- Google 登录；
- 学生 Team/Class 资料；
- Quiz 目录、锁定/开放状态及答题流程；
- Trainer question bank 与 quiz set 管理；
- 成绩及 leaderboard；
- 按 chapter 排列的 PDF/PPT Study Notes；
- Trainer 后台添加 Google Drive note、排序、发布和隐藏；
- Firebase 不可用时的 localStorage demo fallback。

截至本文件日期：

- `CompetitionTraining` 的 `main` 与 `origin/main` 都在 `6d03c46`。
- GitHub Pages 对 `6d03c46` 的 deployment 已成功。
- 线上 `js/firebase-adapter.js` 已确认包含 `quizUsers` 修正。
- Firestore rules 已成功发布到 `tccd-942b9`。
- 不使用 Firebase Storage；Notes 文件保留在 Trainer 的 Google Drive。
- Firebase Storage 页面要求升级 Blaze，因此当前设计刻意绕开 Storage。
- Chapter 3 quiz bank / quiz set 已写入 Firestore；最后已知状态为 `draft`，学生端应显示 `Locked`，不是 `Available`。

### 用户偏好

- 用户通常使用中文夹英文沟通。
- 用户曾明确要求不要使用 computer use / 浏览器 UI 自动控制。优先使用源码、CLI、Firebase CLI、Git 与只读 HTTP/API 检查。
- 涉及 UI 时，先直接实现并给用户可验证结果；不要要求用户理解复杂技术细节。
- 未经用户明确要求，不要删除真实 Firestore 资料、Google Drive 文件或覆盖共享系统 rules。

---

## 2. 项目与本机路径

### 2.1 Quiz App 的 Git clone（当前主要工作副本）

```text
C:\Users\wskan\Documents\Codex\2026-12-04\qu\work\CompetitionTraining
```

仓库：

```text
https://github.com/Wsk1234567/CompetitionTraining.git
```

### 2.2 最早的 MiMo/source copy

```text
C:\Users\wskan\XiaomiMiMoProjects\Competitors Training Online\output\quiz-app
```

说明：最近重要的 `firebase-adapter.js` 和 `firestore.rules` 修正曾同步到这里，但继续开发前仍要用 diff 核对。GitHub 仓库 clone 应视为发布源码的主要来源。

### 2.3 共享 Firestore rules 所在仓库

```text
C:\Users\wskan\Documents\ChatGPT\Excel\DivisionMemberSystem
```

Firestore rules 的生产权威文件是：

```text
C:\Users\wskan\Documents\ChatGPT\Excel\DivisionMemberSystem\src\promotion.firestore.rules
```

部署 config：

```text
C:\Users\wskan\Documents\ChatGPT\Excel\DivisionMemberSystem\firebase.quiz.json
```

非常重要：Quiz repo 内的 `firestore.rules` 是 quiz-only 参考副本，不能直接部署到共享 Firebase project，否则会覆盖 DivisionMemberSystem 的 Promotion rules。

### 2.4 共享 rules 仓库当前情况

Quiz rules 最新相关 commit：

```text
d8aaaf7 Isolate quiz user profiles
```

DivisionMemberSystem 工作区有其他系统的未提交改动和未追踪文件。不要执行：

```text
git reset --hard
git checkout -- .
git clean -fd
```

部署或提交 Quiz rules 时，只处理 `src/promotion.firestore.rules` 的目标 diff。

---

## 3. 技术架构

### 3.1 前端

这是无 bundler、无 framework 的静态网站：

- HTML；
- CSS；
- plain JavaScript；
- Firebase Compat SDK `10.14.1`；
- Google Fonts：Fraunces + Inter。

没有 npm build step。GitHub Pages 直接发布仓库内容。

### 3.2 Firebase

使用：

- Firebase Authentication；
- Google Sign-In；
- Cloud Firestore。

不使用：

- Firebase Storage；
- Cloud Functions；
- Firebase Hosting；
- 后端 server。

Firebase Web config 位于：

```text
js/firebase-config.js
```

Firebase Web config 不是 service-account secret，可以出现在前端。不要把 service account、refresh token、Firebase CLI login code、OAuth code 或私人 token 写入仓库或交接文档。

### 3.3 Hosting

使用 GitHub Pages：

```text
https://wsk1234567.github.io/CompetitionTraining/
```

Push `main` 后由 GitHub Actions 的 `Deploy GitHub Pages` workflow 自动更新。

不要部署到共享 Firebase Hosting 默认 site，以免覆盖其他系统。

### 3.4 双模式 Store

加载顺序为：

```text
js/firebase-config.js
js/data.js
js/store.js
js/auth.js
js/firebase-adapter.js
page inline script
```

- `js/store.js`：localStorage demo implementation，也提供共同 helper。
- `js/auth.js`：local demo auth 与共同 UI helper。
- `js/firebase-adapter.js`：Firebase 启用后，覆盖 `window.Auth` 与 `window.Store` 的数据方法。
- 页面只调用稳定的 `Auth` / `Store` API，不直接区分 local 或 Firebase mode。

Local storage key：

```text
sja_trauma_quiz_v1
```

---

## 4. 文件地图

```text
index.html                 学生登录页及登录后的 Home Hub
quiz.html                  Quiz 目录、答题、结果页
notes.html                 学生 Study Notes 目录、搜索、打开与下载
leaderboard.html           每周排行榜
admin.html                 Trainer 后台：Quiz sets、Question bank、Notes
css/app.css                全站设计系统、组件和 responsive styles
js/firebase-config.js      Firebase Web config 与 trainer allowlist
js/firebase-adapter.js     Firebase Auth/Firestore adapter
js/store.js                localStorage Store + shared helpers
js/auth.js                 local auth + shared auth/UI helpers
js/data.js                 15 道初始 seed questions
firestore.rules            Quiz-only 参考 rules；不要对共享 project 直接部署
firestore.indexes.json     Firestore indexes 参考
firebase.json              Quiz repo 的 Firebase 配置参考
FIREBASE_SETUP.md          初始 Firebase 说明；部分内容已过时，见本文件
README.md                  简短项目介绍
```

`FIREBASE_SETUP.md` 仍把 profile collection 写成 `users/{uid}`，这已经过时。当前生产使用 `quizUsers/{uid}`。

---

## 5. 登录、角色与用户资料

### 5.1 Trainer allowlist

前端 allowlist 位于 `js/firebase-config.js`：

```text
sttjjj1234@gmail.com
wskang1230@gmail.com
```

共享 Firestore rules 的 `quizTrainer()` 必须维护相同列表。只改前端列表不会获得 Firestore 写入权限；只改 rules 也不会让前端正确显示 Trainer role。

新增 Trainer 时必须同时改：

1. `CompetitionTraining/js/firebase-config.js`；
2. `DivisionMemberSystem/src/promotion.firestore.rules` 的 `quizTrainer()`；
3. 部署 Firestore rules；
4. push Quiz repo 并等 Pages 完成。

### 5.2 为什么改成 `quizUsers`

最初 Quiz App 使用：

```text
users/{uid}
```

但 `tccd-942b9` 是共享 Firebase project，DivisionMemberSystem 或其他系统可能已经在同一个 `users` document 保存不同字段。Quiz rules 对字段使用严格 `keys().hasOnly(...)`，因此其他账号登录时，merge update 会出现：

```text
Missing or insufficient permissions
```

表现为：

- Google 登录看似成功；
- 随后显示 no permission；
- 看不到 Quiz；
- 看不到或下载不到 Notes。

修正 commit：

```text
6d03c46 Isolate quiz user profiles
```

当前 profile collection：

```text
quizUsers/{uid}
```

`loadSession()` 在新 `quizUsers` document 不存在时，会尝试只读旧的 `users/{uid}` 一次，用于迁移 name / picture / className。之后只写 `quizUsers`，不再写共享 `users`。

共享 rules 暂时保留旧 `/users/{uid}` Quiz block，作为旧客户端兼容。不要在没有审计其他系统用途前删除或放宽它。

### 5.3 `quizUsers` schema

```js
{
  uid: string,
  email: string,
  name: string,
  picture: string,
  role: "student" | "trainer",
  className: string,
  createdAt: number
}
```

安全原则：

- 用户只能创建/读取/更新自己的 profile；
- Trainer 可读取所有 Quiz profiles；
- 普通用户不能把自己升级为 Trainer；
- Trainer 身份同时由 Google email allowlist 与 rules 验证；
- 禁止 profile delete。

---

## 6. Firestore collections 与 schema

### 6.1 `quizUsers/{uid}`

用途：Quiz App 专用登录 profile 和 Team/Class。

Schema 见上一节。

### 6.2 `questions/{questionId}`

常见结构：

```js
{
  id: "q1" | "generated-id",
  dim: "primary" | "roles" | "loop" | "gate",
  tag: string,
  stem: string,
  context: string,
  options: string[],
  answer: number,
  note: string,
  active: boolean
}
```

- 所有已登录用户可读。
- 只有 allowlisted Trainer 可写。
- `answer` 是从 0 开始的选项 index。
- `note` 会在学生锁定答案后显示，当前代码允许 HTML；不要把不可信用户输入直接放进去。
- `active === false` 的 question 不会进入新 Quiz，答题时也会被过滤。

当 Firestore `questions` 为空，而且当前登录者是 Trainer，`js/data.js` 的 15 道 `SEED_QUESTIONS` 会自动 batch import。

### 6.3 `quizzes/{quizId}`

常见结构：

```js
{
  id: string,
  name: string,
  questionIds: string[],
  status: "draft" | "scheduled" | "published" | "archived",
  publishOn: "YYYY-MM-DD" | null,
  createdAt: number,
  updatedAt: number,
  publishedAt?: number
}
```

业务规则：

- 只有一个 Quiz 可以是 `published`。
- Publish 一个 Quiz 时，其他已 published Quiz 会退回 `draft`。
- `draft`：学生目录显示 `Locked`。
- `scheduled`：到日期时 client-side `syncScheduled()` 会把到期 Quiz 当成 published；Trainer client 会把状态写回 Firestore。
- `published`：学生目录显示 `Available`，可以答题。
- `archived`：学生 Quiz 目录不显示。
- 学生能读取所有 Quiz documents，因此能看到 Locked 目录，但不能修改。

### 6.4 `scores/{scoreId}`

常见结构：

```js
{
  id: string,
  studentId: string,
  name: string,
  className: string,
  quizId: string,
  quizName: string,
  week: string,
  score: number,
  total: number,
  correct: number,
  durationMs: number,
  dims: {
    primary: { c: number, t: number },
    roles: { c: number, t: number },
    loop: { c: number, t: number },
    gate: { c: number, t: number }
  },
  createdAt: number
}
```

规则：

- 已登录用户可读所有 scores，用于 leaderboard。
- 学生只能创建 `studentId == request.auth.uid` 且 `id == document ID` 的 score。
- Trainer 可 update/delete。
- Leaderboard 每周只取每位学生最好成绩；同分时较短 duration 优先。

注意：现在所有登录学生可读取所有 score documents。这是现有设计，但若未来保存更多私人资料，应改成专用 leaderboard projection，不能继续扩大 score schema。

### 6.5 `notes/{noteId}`

当前常见结构：

```js
{
  id: string,
  chapter: string,
  chapterOrder: number,
  itemOrder: number,
  title: string,
  remark: string,
  driveUrl: string,
  fileType: "PDF" | "PPT",
  uploaderUid: string,
  uploaderName: string,
  uploaderTeam: string,
  status: "pending" | "published" | "hidden",
  createdAt: number,
  updatedAt: number,
  publishedAt?: number
}
```

规则：

- 只有 Trainer 可 create/update/delete Notes。
- Create 必须先是 `pending`。
- 学生只能读 `status == published` 的 Notes。
- Trainer 可读全部 Notes。
- `driveUrl` 只能是 `https://drive.google.com/...` 或 `https://docs.google.com/...`。
- `fileType` 只允许 `PDF` 或 `PPT`。
- `chapterOrder` 与 `itemOrder` 允许 1–9999。
- 文件本身不在 Firebase；Firestore 只保存 Google Drive link 与 metadata。

---

## 7. 学生端 UX 与业务流程

### 7.1 `index.html`

未登录时显示 Google Sign-In。

登录后是 Home Hub：

- Quiz；
- Study Notes；
- Leaderboard；
- 个人 stats。

第一次登录如果 `className` 为空，会要求选择 Team/Class。

### 7.2 `quiz.html`

默认进入 Quiz 目录，不是直接进入题目。

目录行为：

- 按 `createdAt` 由旧到新排列；
- 同时间再用 name natural sort；
- 非 archived Quiz 都显示；
- 当前唯一 published Quiz 显示 `Available`；
- 其他显示 `Locked`；
- Available 链接为 `quiz.html?id={quizId}`；
- 直接打开 locked id 会回目录并提示 `That quiz is locked.`。

答题行为：

- 选择答案后立即锁定；
- 显示正确/错误状态；
- 显示 Trainer note；
- 完成后计算百分比与四个 dimension breakdown；
- 保存 score；
- 显示最多四个需要复习的 missed questions。

### 7.3 `notes.html`

学生只看到 published Notes。

显示结构：

```text
Chapter heading
  [PDF/PPT icon] File title [type] [download icon]
  [PDF/PPT icon] File title [type] [download icon]
```

排序：

1. `chapterOrder`；
2. chapter natural alphabetical/numeric order；
3. `itemOrder`；
4. title natural alphabetical/numeric order。

PDF 与 PPT 使用不同 icon。

点击 title：打开原本 Google Drive/Google Slides link。  
点击 download icon：尝试 direct download/export。

Download URL 转换：

- Google Slides `/presentation/d/{id}` → `/export/pptx`；
- Drive `/file/d/{id}` → `drive.usercontent.google.com/download?...`；
- 不能识别的 link 回退到原 URL。

重要限制：由于文件在 Google Drive 且跨域，前端不能百分之百强制浏览器直接保存。Google 可能因为权限、未登录、病毒扫描、大文件确认或 Workspace policy，仍显示 Google 页面。不要承诺所有 Drive link 都一定无中间页下载。

Google Drive 文件必须设置适当 Viewer 权限，否则学生即使能读取 Firestore note，也打不开真实文件。

---

## 8. Trainer 后台流程

入口：

```text
https://wsk1234567.github.io/CompetitionTraining/admin.html
```

非 allowlisted Google account 不应获得 Trainer 写入权限。

### 8.1 建立 Question

1. 登录 Admin。
2. 打开 `Question bank` tab。
3. 点击 `+ New question`。
4. 填 stem、context、options、correct answer、dimension/tag、Trainer note。
5. 保存。

Question bank 上方有 Quiz folders：

- `All questions`；
- 每个 Quiz set 各一个 folder；
- folder 显示 question 数量及 `Available`/`Locked`。

点击 folder 后只显示该 Quiz 的 questions。

### 8.2 建立 Quiz Set

1. 打开 `Quiz sets` tab。
2. 点击 `+ New quiz set`。
3. 填 Quiz name。
4. 勾选 questions。
5. 选择状态：Hold、Schedule 或 Publish。
6. 保存。

状态操作：

- `Publish now`：学生立即 Available，并自动 Hold 其他 published Quiz；
- `Hold`：改回 draft；
- `Schedule`：设置日期；
- `Archive`：从学生目录隐藏；
- `Delete`：永久删除 Quiz document，但不会删除 questions。

删除 question 时，Admin 会把该 question id 从所有 quiz `questionIds` 中移除。

### 8.3 添加 Study Note

目前只有 Trainer 可以添加。

1. 打开 `Notes` tab。
2. 点击 `Add Drive note`。
3. 填：
   - Chapter heading；
   - Chapter order；
   - File order；
   - Title；
   - Google Drive sharing link；
   - Optional description。
4. UI 根据 link/title 自动检测 PDF 或 PPT。
5. Add 后先保存为 `pending`。
6. 在列表点击 Publish，学生才看得到。

Edit Note 目前允许改：

- chapter；
- chapter order；
- file order；
- title；
- status。

rules 故意不允许 edit 时替换 `driveUrl` 或 uploader identity。需要换文件时，建立新 Note，再隐藏/删除旧 Note。

---

## 9. Chapter 3 当前状态

用户要求根据第三课 slide 建立 Chapter 3 quiz bank。

最后已知 Firestore 状态：

```text
Quiz ID: quiz_chapter_3
Name: Chapter 3 — Assessing a Casualty
Question count: 15
Status: draft
Student state: Locked
```

这个 quiz set 及其 questions 是 Firestore 线上数据，不是 `js/data.js` seed 的一部分，因此 clone repo 后只看源码可能看不到它们。

如果用户要开放 Chapter 3：

1. 用 Trainer account 登录 Admin；
2. 进入 Quiz sets；
3. 找到 `Chapter 3 — Assessing a Casualty`；
4. 点击 `Publish now`；
5. 说明：这会把当前其他 published Quiz 自动退回 draft。

不要未经用户确认自动发布，因为生产设计一次只开放一个 Quiz。

---

## 10. Firestore rules

### 10.1 权威来源

生产部署必须使用：

```text
C:\Users\wskan\Documents\ChatGPT\Excel\DivisionMemberSystem\src\promotion.firestore.rules
```

它同时包含：

- DivisionMemberSystem Promotion rules；
- Quiz helper functions；
- `users` legacy compatibility；
- `quizUsers`；
- `questions`；
- `quizzes`；
- `scores`；
- `notes`；
- 最后的 deny-all fallback。

### 10.2 部署命令

```powershell
cd "C:\Users\wskan\Documents\ChatGPT\Excel\DivisionMemberSystem"
npx --yes firebase-tools@15.38.1 deploy --only firestore:rules --project tccd-942b9 --config firebase.quiz.json
```

成功输出应包含：

```text
rules file ... compiled successfully
released rules ... to cloud.firestore
Deploy complete!
```

### 10.3 规则修改安全要求

部署前：

1. `git status --short`；
2. `git diff -- src/promotion.firestore.rules`；
3. 确认 Promotion blocks 没有被删改；
4. 确认最后 deny-all 仍存在；
5. 编译/deploy；
6. 只 stage rules 文件的目标修改；
7. 不要顺便提交共享仓库的其他 dirty files。

绝对不要从 Quiz repo 执行：

```powershell
firebase deploy --only firestore:rules
```

除非 config 明确指向 merged shared rules。Quiz-only rules 会破坏共享 project 的其他系统权限。

---

## 11. 发布与验证流程

### 11.1 本地预览

```powershell
cd "C:\Users\wskan\Documents\Codex\2026-12-04\qu\work\CompetitionTraining"
python -m http.server 8766 --bind 127.0.0.1
```

打开：

```text
http://127.0.0.1:8766/
```

如果 Firebase Authentication 报 unauthorized domain，需要在 Firebase Authentication 的 Authorized domains 加入 `127.0.0.1`；不要用 `file://` 打开页面。

### 11.2 基本静态检查

此 repo 目前没有完整自动测试 suite。最低限度运行：

```powershell
node --check js/firebase-adapter.js
node --check js/store.js
node --check js/auth.js
node --check js/data.js
git diff --check
git status -sb
```

页面逻辑大量写在 HTML inline scripts，因此 `node --check` 不覆盖全部页面 JavaScript。修改 inline script 后需要本地 HTTP smoke test。

### 11.3 Push

```powershell
git fetch origin
git status -sb
git rev-list --left-right --count HEAD...origin/main
git add -- <only intended files>
git commit -m "Clear focused message"
git push origin main
```

### 11.4 GitHub Pages deployment 检查

公开 API：

```powershell
$runs = Invoke-RestMethod -Uri 'https://api.github.com/repos/Wsk1234567/CompetitionTraining/actions/runs?per_page=10'
$runs.workflow_runs | Select-Object -First 5 id,name,status,conclusion,head_sha,html_url
```

等待对应 `head_sha`：

```text
status = completed
conclusion = success
```

### 11.5 线上 asset 验证

避免浏览器 cache，可加 query string：

```powershell
$url = 'https://wsk1234567.github.io/CompetitionTraining/js/firebase-adapter.js?v=<commit>'
$body = (Invoke-WebRequest -Uri $url -UseBasicParsing).Content
$body.Contains('collection("quizUsers")')
```

不要只根据 push 成功就说“已上线”；必须确认 Pages workflow 与线上 asset。

### 11.6 用户端 cache 处理

发布后让用户：

1. Log out；
2. `Ctrl + F5`；
3. 重新用 Google account 登录；
4. 第一次登录按提示选 Team/Class。

---

## 12. 最近改动历史

```text
6d03c46 Isolate quiz user profiles
d6f4c31 Group question bank by quiz set
50bc5f0 Add custom note ordering and file icons
9ac38a1 Add note type detection and quiz directory
b7f0222 Make note download icon download files
f7bded8 Unify student navigation into a single home hub
94f035b Group PDF notes by chapter
b96fcab Show published PDF notes as preview cards
2677089 Limit study notes to trainer Drive links
d0a7287 Harden notes permissions and file lifecycle
a9ba759 Add shared notes page and team names; align student/admin UI
23265e0 Enable GitHub Pages deployment
77acc90 Add Firebase-backed competition quiz app
880be37 Initial commit
```

功能演进重点：

- Notes 最初考虑上传 Firebase Storage，后来因为 Blaze requirement 改为 Trainer Google Drive link。
- Notes 从学生提交改为只有 Trainer 添加。
- 学生 Notes 变为 chapter/file 目录，并有独立 PDF/PPT icon。
- Download icon 会构造 Drive direct download/export URL。
- Quiz 从直接进入题目改为目录：Locked / Available。
- Admin Question Bank 按 Quiz Set folders 分类。
- Notes 支持 chapter order 与 item order。
- 用户 profile 从共享 `users` 隔离到 `quizUsers`。

---

## 13. 已知限制与技术债

### 13.1 Notes 下载不能完全由前端控制

Google Drive 可能仍跳到 preview/confirmation/sign-in 页面。原因不是 download icon 没有 URL，而是 Google 的跨域与权限策略。若要求真正的一键下载，需要：

- 确保 Drive file 是真实上传的 PDF/PPTX，不只是某些特殊 preview link；
- Viewer 权限正确；
- 使用稳定 file ID；
- 或未来改用可负担的 object storage / backend proxy。

不要通过把私人文件设为全网公开来“修复”下载，除非用户清楚接受隐私影响。

### 13.2 Optimistic write

Questions、Quiz status、Scores 的部分写入使用 `reportWrite()`，UI 先改 cache，再异步写 Firestore。如果网络失败，会 toast，但页面可能短暂显示未真正持久化的状态。

高风险管理操作未来可考虑改为 `await` 后才更新 UI。

### 13.3 全量 collection load

登录后 `loadStore()` 会读取：

- 所有 questions；
- 所有 quizzes；
- 所有 scores；
- 学生只查询 published notes，Trainer 查询全部 notes。

数据量小的时候简单可用；规模变大后应：

- questions 按 quiz IDs 按需加载；
- leaderboard 按 week query；
- 使用 pagination；
- 避免所有学生读取无限增长的 score history。

### 13.4 Scheduled publish 是 client-driven

没有 Cloud Function/cron。`syncScheduled()` 在客户端打开页面时运行。Trainer client 会把到期状态写回；Student client 会在自己的 cache 中把到期 Quiz 当成 available。

如果未来要求精确到分钟、可靠自动发布，应使用受控 backend scheduler。

### 13.5 Rules schema validation 不完整

`questions` 和 `quizzes` 当前 Trainer write 是宽泛 `allow write: if quizTrainer()`，不像 `notes`/`quizUsers` 那样严格验证字段。Trainer account 被盗时可写任意字段。

未来强化 rules 时要先 inventory 线上 document shapes，避免一次收紧导致旧 documents 无法更新。

### 13.6 README/FIREBASE_SETUP 有过时内容

至少这项已过时：

```text
users/{uid} — profile, role, team
```

应改为：

```text
quizUsers/{uid} — quiz profile, role, team
users/{uid} — legacy read-only migration/compatibility path
```

### 13.7 没有端到端自动测试

目前主要依赖：

- syntax check；
- Firestore rules compile；
- manual local smoke test；
- GitHub Pages deployment；
- 用户账号实际测试。

任何 auth/rules 变更都应至少用：

- Trainer account；
- 普通 student account；
- fresh account；
- locked quiz；
- published quiz；
- published/hidden note；

做 acceptance check。

---

## 14. 安全边界

- 不要把 Firebase CLI login code 或 OAuth token 保存到文件、Git commit、issue 或聊天摘要。
- 不要放 service account JSON 到前端仓库。
- 不要让 client-provided `role: trainer` 决定权限。
- 不要把 Admin 页面的隐藏视为安全；真正安全依赖 Firestore rules。
- 不要移除共享 rules 最后的 deny-all。
- 不要把 Notes create 权限开放给所有学生；用户已明确要求只有他/Trainer 可以 upload/add note。
- 不要部署 Firebase Storage 或要求升级 Blaze，除非用户重新明确同意成本与架构变化。
- 不要删除真实 score/question/quiz/note documents 做测试。
- 不要改 DivisionMemberSystem Promotion rules 来配合 Quiz，除非确实必要且有 targeted diff。
- 不要把 Firebase Web `apiKey` 误当作后端密钥；真正的安全必须在 Auth + rules。

---

## 15. 常见故障排查

### 15.1 登录后 `no permission`

检查顺序：

1. 线上 adapter 是否包含 `quizUsers`；
2. Firestore rules 是否已部署 `match /quizUsers/{userId}`；
3. 浏览器是否仍 cache 旧 adapter；
4. `quizUsers/{uid}` 是否存在非法旧 schema；
5. Firebase Console Authentication 中该用户是否存在；
6. Console error 是 auth 还是 Firestore permission-denied。

不要再把 Quiz writes 改回 `/users/{uid}`。

### 15.2 登录成功但 Quiz 目录为空

检查：

- Firestore `quizzes` 是否有 documents；
- Quiz 是否 `archived`；
- `Store.ready()` 是否失败；
- questions/quizzes rules 是否允许 signed-in read；
- 浏览器 console 是否有 Firestore load error。

Locked Quiz 也应该显示在目录；只有 archived 不显示。

### 15.3 Quiz 都是 Locked

这通常是正常状态：没有 Quiz 是 `published`。

到 Admin > Quiz sets > 对目标 Quiz 点击 `Publish now`。

### 15.4 Notes 页面为空

检查：

- Note 是否 `published`；
- 学生是否已登录；
- Drive link metadata 是否存在；
- Firestore student query `where("status", "==", "published")` 是否成功；
- rules 是否仍允许 signed-in read published notes。

Pending/Hidden Notes 对学生不可见是正常安全行为。

### 15.5 Download icon 打开 Google 页面

检查 link shape：

- Slides：`https://docs.google.com/presentation/d/{id}/...`
- Drive file：`https://drive.google.com/file/d/{id}/view...`

检查 Viewer permission。若 Google 仍拦截，说明是 Drive policy/confirmation，不应使用前端 hack 绕过 Google 权限。

### 15.6 Trainer 可以登录但不能写

检查同一个 lowercase email 是否同时存在于：

- `js/firebase-config.js` 的 `QUIZ_TRAINER_EMAILS`；
- merged rules 的 `quizTrainer()`。

然后确认 user 是 Google provider、email verified，并重新部署 rules/刷新页面。

---

## 16. 推荐 Claude 接手步骤

1. 先完整阅读本文件。
2. 在 Quiz repo 运行：

   ```powershell
   git status -sb
   git log -5 --oneline
   git fetch origin
   git rev-list --left-right --count HEAD...origin/main
   ```

3. 阅读：

   ```text
   README.md
   FIREBASE_SETUP.md
   js/firebase-config.js
   js/firebase-adapter.js
   js/store.js
   admin.html
   quiz.html
   notes.html
   ```

4. 如果任务涉及权限，再只读检查：

   ```text
   DivisionMemberSystem/src/promotion.firestore.rules
   DivisionMemberSystem/firebase.quiz.json
   ```

5. 先说明任务影响层：

   - UI only；
   - Firestore data；
   - Firestore rules；
   - GitHub Pages deployment；
   - Google Drive permission。

6. 只改目标文件，保留其他人的 dirty changes。
7. 运行 syntax/diff checks。
8. 用户要求上线时才 push/deploy。
9. 发布后确认 GitHub Pages action 与真实线上 asset。
10. 最后告诉用户需要做的唯一手动动作，例如 Publish Quiz 或设置 Drive Viewer permission。

---

## 17. 可直接复制给 Claude 的提示词

```text
你正在接手 Competition Training Quiz App。

Quiz 项目路径：
C:\Users\wskan\Documents\Codex\2026-12-04\qu\work\CompetitionTraining

GitHub：
https://github.com/Wsk1234567/CompetitionTraining

线上：
https://wsk1234567.github.io/CompetitionTraining/

共享 Firestore rules 项目路径：
C:\Users\wskan\Documents\ChatGPT\Excel\DivisionMemberSystem

开始前完整阅读：
CLAUDE_HANDOFF_QUIZ_APP_2026-12-07.md
README.md
FIREBASE_SETUP.md
js/firebase-adapter.js
js/store.js
admin.html
quiz.html
notes.html

当前线上 commit 是 6d03c46。用户 profile 已从共享 users/{uid} 隔离到 quizUsers/{uid}，新 profile 不得再写回 users collection。firebase-adapter 只会从旧 users document 做一次只读迁移。

Firestore project tccd-942b9 与 DivisionMemberSystem 共用。生产 rules 的权威文件是 DivisionMemberSystem/src/promotion.firestore.rules，并通过 firebase.quiz.json 部署。绝对不要把 CompetitionTraining/firestore.rules 单独部署到共享 project，否则可能覆盖 Promotion rules。

Notes 不使用 Firebase Storage；文件在 Trainer 的 Google Drive。只有 allowlisted Trainer 可添加、编辑、发布、隐藏和删除 Note。学生只能读取 published Notes。Drive direct download 可能仍被 Google 权限/确认页拦截，不要用不安全方式绕过。

Quiz 学生页是目录。只有唯一 published Quiz 显示 Available，draft/scheduled 显示 Locked，archived 不显示。Chapter 3 — Assessing a Casualty 最后已知有 15 题且状态为 draft；未经用户确认不要自动 Publish，因为 Publish 会把其他 live Quiz退回 draft。

用户偏好中文夹英文，并明确说过不要 computer use。优先使用源码、CLI、Git、Firebase CLI 和只读 HTTP/API。不要保存或复述 OAuth login code/token。

开始任何修改前先运行 git status，保护两个仓库的未提交改动。未经用户明确要求，不要删除线上数据、不要升级 Blaze、不要启用 Firebase Storage、不要 push/deploy。完成后运行 node --check、git diff --check，并在发布时确认 GitHub Pages workflow 与线上 asset，不要只报告“应该可以”。
```

---

## 18. 最后核对清单

开始新任务前，请回答：

- 这是 UI、Firestore document、rules、Drive permission 还是 cache 问题？
- 是否需要普通 Student 和 Trainer 两种账号测试？
- 是否会影响共享 Firebase project 的其他系统？
- 是否在修改权威 merged rules，而不是 quiz-only reference？
- 是否保持 `quizUsers` 隔离，不再写共享 `users`？
- 是否只有 Trainer 可以添加 Notes？
- Note 是否必须 published 才给学生看？
- Quiz 是否必须 published 才 Available？
- Publish 新 Quiz 是否会自动 Hold 旧 Quiz？
- Drive 文件是否有正确 Viewer permission？
- 当前 worktree 是否有其他人的 dirty changes？
- 用户是否明确要求 push/deploy？
- 发布后是否实际检查 Pages action 与线上 asset？

不确定时，先做只读检查，再向用户说明需要的最小动作。
