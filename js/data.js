/* St John Trauma Quiz — seed question bank */
window.SEED_QUESTIONS = [
  {
    id: "q1",
    dim: "primary",
    tag: "Primary survey",
    stem: "An adult is unresponsive and not breathing normally. What does the case system demand first?",
    context: "Your four-person team is on scene. Num 2–4 are beside you.",
    options: [
      "Begin Secondary Survey so nothing is missed",
      "Start DRABCD and treat immediate life threats as you find them",
      "Take a full history from bystanders before touching the casualty",
      "Assign Num 2 and Num 3 to head-to-toe exam straight away"
    ],
    answer: 1,
    note: "DRABCD governs the whole case. Immediate threats interrupt everything else — Secondary Survey opens only when the casualty is stable and nothing more urgent remains.",
    active: true
  },
  {
    id: "q2",
    dim: "gate",
    tag: "Gate",
    stem: "When is the team allowed to enter Secondary Survey?",
    context: "Primary survey is underway. Decide the gate carefully — this is a favourite competition check.",
    options: [
      "As soon as the casualty is found",
      "When Num 1 has written the opening report",
      "When DRABCD is complete, nothing more urgent remains, and the casualty is stable",
      "Only after the ambulance arrives"
    ],
    answer: 2,
    note: "The gate is explicit: primary survey complete + nothing more urgent + casualty stable. Rushing into Secondary Survey while a life threat is open is a common deduction.",
    active: true
  },
  {
    id: "q3",
    dim: "roles",
    tag: "Team roles",
    stem: "Who leads the team and prioritises findings during the case?",
    context: "Findings are called out in parallel by the team.",
    options: [
      "Num 2 (upper part)",
      "Num 1 (leader)",
      "Whoever found the problem",
      "Num 4 (scene & general)"
    ],
    answer: 1,
    note: "Num 1 leads. Everyone reports important findings to Num 1; Num 1 prioritises and assigns. Finding something does not make you the decision-maker.",
    active: true
  },
  {
    id: "q4",
    dim: "roles",
    tag: "Team roles",
    stem: "In Secondary Survey, Num 2 is responsible for —",
    context: "Same four positions, same colours. All four work in parallel.",
    options: [
      "Scene safety and general support jobs",
      "Upper-part head-to-toe examination",
      "Lower-part head-to-toe examination",
      "Final handover only"
    ],
    answer: 1,
    note: "Stable split: Num 2 upper · Num 3 lower · Num 4 scene/general · Num 1 leads. Important findings go to Num 1 immediately.",
    active: true
  },
  {
    id: "q5",
    dim: "roles",
    tag: "Team roles",
    stem: "In Secondary Survey, Num 3 is responsible for —",
    context: "Same four positions, same colours. All four work in parallel.",
    options: [
      "Scene safety and general support jobs",
      "Upper-part head-to-toe examination",
      "Lower-part head-to-toe examination",
      "Sole authority on all treatment"
    ],
    answer: 2,
    note: "Num 3 takes the lower part. All four work in parallel; important findings are reported to Num 1 immediately, not at the end.",
    active: true
  },
  {
    id: "q6",
    dim: "roles",
    tag: "Team roles",
    stem: "Which best describes Num 4's role in the four-person system?",
    context: "Think about what keeps the casualty-focused Nums free to work.",
    options: [
      "Always performs airway manoeuvres alone",
      "Scene and general jobs supporting the team",
      "Lower-limb examination only",
      "Delivers the final handover only"
    ],
    answer: 1,
    note: "Num 4 covers scene and general jobs so the others can focus on the casualty. The handover is Num 1's job.",
    active: true
  },
  {
    id: "q7",
    dim: "loop",
    tag: "Report & treat",
    stem: "A new finding is discovered. What is the correct working loop?",
    context: "Think of the master map: finding → report → priority → treatment → result.",
    options: [
      "Treat immediately without telling Num 1",
      "Report to Num 1 → prioritise/assign → treat → reassess result",
      "Write it down and discuss in the debrief",
      "Wait until every finding is collected, then treat all at once"
    ],
    answer: 1,
    note: "The working loop is finding → report Num 1 → prioritise/assign → treatment → reassessment/result. Then continue — or return if the situation demands it.",
    active: true
  },
  {
    id: "q8",
    dim: "gate",
    tag: "Return gate",
    stem: "Mid-Secondary Survey, the casualty deteriorates and a life threat appears. Where do you go?",
    context: "This is the corrected distinction trainers keep hitting.",
    options: [
      "Continue the survey and note it for handover",
      "Finish the current body region first",
      "Return to DRABCD immediately",
      "Restart Secondary Survey from the head"
    ],
    answer: 2,
    note: "Life threat / condition change = return to DRABCD. Treatment reassessment is a local loop; a new life threat is a different door — it pulls the whole team back to primary survey.",
    active: true
  },
  {
    id: "q9",
    dim: "loop",
    tag: "Reassess",
    stem: "After treatment, what closes the loop?",
    context: "Two different reassessments get confused in exams — keep them apart.",
    options: [
      "Hand over immediately",
      "Reassess the treatment result, then continue or escalate",
      "Start Secondary Survey again from the top",
      "Ask the casualty to self-report only"
    ],
    answer: 1,
    note: "Treatment reassessment checks whether the intervention worked. If the case is no longer stable, the door back to DRABCD is open again — those are two different loops.",
    active: true
  },
  {
    id: "q10",
    dim: "gate",
    tag: "Return gate",
    stem: "How is treatment reassessment different from returning to DRABCD?",
    context: "The examiner loves this contrast.",
    options: [
      "They are the same thing",
      "Treatment reassessment checks the intervention; return to DRABCD is for a life threat or condition change",
      "Return to DRABCD is only for paperwork",
      "Treatment reassessment is done by Num 4 only"
    ],
    answer: 1,
    note: "Keep the two loops apart: reassessment is local to a treatment; a new life threat is a different door — it returns the team to primary survey.",
    active: true
  },
  {
    id: "q11",
    dim: "loop",
    tag: "Report & treat",
    stem: "During Secondary Survey, important findings should be —",
    context: "Parallel work still has a reporting line.",
    options: [
      "Collected silently and revealed at the end",
      "Reported immediately to Num 1",
      "Sent directly to the ambulance crew",
      "Ignored unless the casualty complains"
    ],
    answer: 1,
    note: "All four act in parallel, but findings do not travel sideways — they go straight to Num 1 so priorities can be set.",
    active: true
  },
  {
    id: "q12",
    dim: "loop",
    tag: "Handover",
    stem: "At the stable finish, who delivers the ordered handover?",
    context: "Monitoring and transfer prep are done. The report must be ordered.",
    options: [
      "Num 4, because they held the scene",
      "The team speaks in parallel so nothing is lost",
      "Num 1, in a clear ordered report",
      "Whichever Num treated the worst injury"
    ],
    answer: 2,
    note: "Num 1 delivers the ordered handover. Parallel work on the way in does not mean parallel speech on the way out — the handover is structured and single-voiced.",
    active: true
  },
  {
    id: "q13",
    dim: "primary",
    tag: "Primary survey",
    stem: "What is the purpose of the primary survey (DRABCD)?",
    context: "Do not confuse it with the detailed examination that follows.",
    options: [
      "A detailed head-to-toe examination",
      "A rapid assessment to find and treat immediate life threats",
      "Collecting a full medical history",
      "Preparing the written competition report"
    ],
    answer: 1,
    note: "Primary survey is rapid and threat-focused. The detailed head-to-toe belongs to Secondary Survey — and only after the gate is open.",
    active: true
  },
  {
    id: "q14",
    dim: "primary",
    tag: "Primary survey",
    stem: "Which statement about immediate threats is correct?",
    context: "One line decides the mark.",
    options: [
      "They can wait until Secondary Survey is finished",
      "They interrupt other work and are treated first",
      "Only Num 1 may notice an immediate threat",
      "They are recorded but not treated during the case"
    ],
    answer: 1,
    note: "Immediate threats interrupt. Anyone may notice them; the system still routes decisions through Num 1.",
    active: true
  },
  {
    id: "q15",
    dim: "roles",
    tag: "Team roles",
    stem: "Four Nums work in parallel during Secondary Survey. How should they operate?",
    context: "Parallel does not mean disconnected.",
    options: [
      "One region at a time, strictly serial, no parallel work",
      "All four work in parallel; important findings go to Num 1 immediately",
      "Num 2 and Num 3 work; Num 1 and Num 4 wait",
      "Everyone works independently without reporting"
    ],
    answer: 1,
    note: "Parallel work with a single reporting line. That is the whole point of the four-person map.",
    active: true
  }
];
