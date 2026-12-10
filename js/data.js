/* St John Trauma Quiz — seed question bank */
window.SEED_QUESTIONS = [
  {
    id: "q1",
    dim: "primary",
    tag: "Primary survey",
    stem: "An adult is unresponsive and not breathing normally. What does the case system demand first?",
    context: "Your four-person team is on scene. Num 2–4 are beside you.",
    options: [
      "Start DRABCD and treat life threats as you find them",
      "Start a quick head-to-toe check so no injury is missed",
      "Get a bystander history first, then begin DRABCD",
      "Send Num 2 and 3 to head-to-toe while Num 1 checks D"
    ],
    answer: 0,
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
      "DRABCD complete and Num 1 has given the opening report",
      "Airway is clear and the casualty responds to voice",
      "DRABCD complete and the ambulance has been called",
      "DRABCD complete, nothing more urgent, casualty stable"
    ],
    answer: 3,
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
      "Num 2, upper-body examiner",
      "Num 4, scene and general",
      "Num 1, the team leader",
      "The Num who made the finding"
    ],
    answer: 2,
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
      "Lower-part head-to-toe examination",
      "Scene safety and general support jobs",
      "Leading and prioritising findings",
      "Upper-part head-to-toe examination"
    ],
    answer: 3,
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
      "Lower-part head-to-toe examination",
      "Upper-part head-to-toe examination",
      "Scene safety and general support jobs",
      "Leading and prioritising findings"
    ],
    answer: 0,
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
      "Upper-part head-to-toe examination",
      "Scene safety and general support jobs",
      "Lower-part head-to-toe examination",
      "Leading and prioritising findings"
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
      "Treat at once → report to Num 1 → reassess result",
      "Report to Num 1 → treat → hand over → reassess at end",
      "Report to Num 1 → prioritise/assign → treat → reassess",
      "Collect all findings → report to Num 1 → treat together"
    ],
    answer: 2,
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
      "Treat it, then continue the survey",
      "Return to DRABCD immediately",
      "Finish this region, then go back",
      "Restart the survey from the head"
    ],
    answer: 1,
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
      "Return to DRABCD and repeat the primary survey",
      "Record the treatment and move to the next region",
      "Tell Num 1 it is done and move on to handover",
      "Reassess the result, then continue or escalate"
    ],
    answer: 3,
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
      "Reassessment checks the treatment; DRABCD return is for a new life threat",
      "Reassessment is done by Num 1; DRABCD return is done by the whole team",
      "Reassessment happens at handover; DRABCD return follows every treatment",
      "Both mean repeating DRABCD; only the person doing it changes"
    ],
    answer: 0,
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
      "Saved for Num 1 at the end",
      "Treated first, then told to Num 1",
      "Reported immediately to Num 1",
      "Shared with the nearest teammate"
    ],
    answer: 2,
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
      "Num 4, who held the scene",
      "Num 1, in a clear ordered report",
      "Each Num reports their own region",
      "The Num who treated the worst injury"
    ],
    answer: 1,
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
      "A detailed head-to-toe check for all injuries",
      "A quick history of what happened and any past illness",
      "A full set of vital signs to record for handover",
      "A rapid check to find and treat immediate life threats"
    ],
    answer: 3,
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
      "They interrupt other work and are treated first",
      "They are treated once the current region is done",
      "They are noted and treated after Secondary Survey",
      "They are treated by Num 4 so others keep working"
    ],
    answer: 0,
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
      "All four work in parallel; findings are shared at handover",
      "Num 2 and 3 examine while Num 1 and 4 wait to treat",
      "All four work in parallel; key findings go to Num 1 at once",
      "Each Num examines and treats their own region alone"
    ],
    answer: 2,
    note: "Parallel work with a single reporting line. That is the whole point of the four-person map.",
    active: true
  }
];
