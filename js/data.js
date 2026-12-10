/* St John Trauma Quiz — seed question bank */
window.SEED_QUESTIONS = [
  {
    "id": "q1",
    "dim": "primary",
    "tag": "Primary survey",
    "stem": "An adult is not responding and not breathing normally. What must your team do first?",
    "context": "Your team of four has arrived. Num 2–4 are next to you.",
    "options": [
      "Start DRABCD and treat life threats as you find them",
      "Start a quick head-to-toe check so no injury is missed",
      "Ask bystanders what happened first, then start DRABCD",
      "Send Num 2 and 3 to check head-to-toe while Num 1 checks D"
    ],
    "answer": 0,
    "note": "DRABCD comes first in every case. Anything life-threatening is treated straight away. Secondary Survey only starts when the casualty is stable and nothing more urgent is left.",
    "active": true
  },
  {
    "id": "q2",
    "dim": "gate",
    "tag": "Gate",
    "stem": "When can the team start the Secondary Survey?",
    "context": "You are in the middle of DRABCD. This is a common competition question.",
    "options": [
      "DRABCD done and Num 1 has given the first report",
      "Airway is clear and the casualty answers when you talk",
      "DRABCD done and the ambulance has been called",
      "DRABCD done, nothing more urgent, casualty stable"
    ],
    "answer": 3,
    "note": "Three things must be true: DRABCD is done, nothing more urgent is left, and the casualty is stable. Starting Secondary Survey while a life threat is still there loses marks.",
    "active": true
  },
  {
    "id": "q3",
    "dim": "roles",
    "tag": "Team roles",
    "stem": "Who leads the team and decides what to do first?",
    "context": "Team members call out what they find at the same time.",
    "options": [
      "Num 2, checks the upper body",
      "Num 4, scene and general jobs",
      "Num 1, the team leader",
      "The Num who found the problem"
    ],
    "answer": 2,
    "note": "Num 1 leads. Everyone tells Num 1 what they find, and Num 1 decides what is most urgent and who does it. Finding a problem does not make you the decision-maker.",
    "active": true
  },
  {
    "id": "q4",
    "dim": "roles",
    "tag": "Team roles",
    "stem": "In Secondary Survey, what is Num 2's job?",
    "context": "The four Nums work at the same time.",
    "options": [
      "Checking the lower half of the body",
      "Scene safety and general support jobs",
      "Leading the team and setting priorities",
      "Checking the upper half of the body"
    ],
    "answer": 3,
    "note": "Num 2 checks the upper half of the body · Num 3 the lower half · Num 4 scene and general jobs · Num 1 leads. Important findings go to Num 1 straight away.",
    "active": true
  },
  {
    "id": "q5",
    "dim": "roles",
    "tag": "Team roles",
    "stem": "In Secondary Survey, what is Num 3's job?",
    "context": "The four Nums work at the same time.",
    "options": [
      "Checking the lower half of the body",
      "Checking the upper half of the body",
      "Scene safety and general support jobs",
      "Leading the team and setting priorities"
    ],
    "answer": 0,
    "note": "Num 3 checks the lower half of the body. Everyone works at the same time and tells Num 1 about important findings straight away, not at the end.",
    "active": true
  },
  {
    "id": "q6",
    "dim": "roles",
    "tag": "Team roles",
    "stem": "What is Num 4's job in the four-person team?",
    "context": "Think about what lets the other Nums focus on the casualty.",
    "options": [
      "Checking the upper half of the body",
      "Scene safety and general support jobs",
      "Checking the lower half of the body",
      "Leading the team and setting priorities"
    ],
    "answer": 1,
    "note": "Num 4 handles scene safety and general jobs so the others can focus on the casualty. The handover is Num 1's job.",
    "active": true
  },
  {
    "id": "q7",
    "dim": "loop",
    "tag": "Report & treat",
    "stem": "Someone finds a new problem. What is the correct order of steps?",
    "context": "Think of the main flow: find → report → decide → treat → check the result.",
    "options": [
      "Treat at once → tell Num 1 → check the result",
      "Tell Num 1 → treat → hand over → check at the end",
      "Tell Num 1 → Num 1 decides who does it → treat → check",
      "Collect all problems → tell Num 1 → treat together"
    ],
    "answer": 2,
    "note": "Find the problem → tell Num 1 → Num 1 decides what comes first and who does it → treat → check if it worked. Then carry on, or go back to DRABCD if needed.",
    "active": true
  },
  {
    "id": "q8",
    "dim": "gate",
    "tag": "Return gate",
    "stem": "During the Secondary Survey, the casualty gets worse and a life threat appears. What do you do?",
    "context": "Trainers check this a lot.",
    "options": [
      "Treat it, then continue the survey",
      "Go back to DRABCD straight away",
      "Finish this body part, then go back",
      "Restart the survey from the head"
    ],
    "answer": 1,
    "note": "If the casualty gets worse or a life threat appears, go back to DRABCD. Checking one treatment is a small loop; a new life threat sends the whole team back to the start.",
    "active": true
  },
  {
    "id": "q9",
    "dim": "loop",
    "tag": "Reassess",
    "stem": "After giving treatment, what should you do next?",
    "context": "Two kinds of re-checking are often mixed up in exams.",
    "options": [
      "Go back to DRABCD and repeat everything",
      "Write down the treatment and move to the next body part",
      "Tell Num 1 it is done and move to handover",
      "Check if it worked, then carry on or get more help"
    ],
    "answer": 3,
    "note": "Check whether the treatment worked. If the casualty is no longer stable, go back to DRABCD. These are two different loops.",
    "active": true
  },
  {
    "id": "q10",
    "dim": "gate",
    "tag": "Return gate",
    "stem": "What is the difference between re-checking a treatment and going back to DRABCD?",
    "context": "Examiners like to test this.",
    "options": [
      "Re-checking sees if a treatment worked; going back to DRABCD is for a new life threat",
      "Re-checking is done by Num 1; going back to DRABCD is done by the whole team",
      "Re-checking is done at handover; going back to DRABCD happens after every treatment",
      "Both mean repeating DRABCD; only the person doing it is different"
    ],
    "answer": 0,
    "note": "Keep them separate: re-checking looks at one treatment. A new life threat is different: it sends the team back to DRABCD.",
    "active": true
  },
  {
    "id": "q11",
    "dim": "loop",
    "tag": "Report & treat",
    "stem": "During Secondary Survey, important findings should be —",
    "context": "Everyone works at the same time, but they still report to one person.",
    "options": [
      "Saved for Num 1 until the end",
      "Treated first, then told to Num 1",
      "Told to Num 1 straight away",
      "Shared with the nearest teammate"
    ],
    "answer": 2,
    "note": "All four work at the same time, but findings go straight to Num 1, not to each other, so Num 1 can decide what comes first.",
    "active": true
  },
  {
    "id": "q12",
    "dim": "loop",
    "tag": "Handover",
    "stem": "At the end, who gives the handover report?",
    "context": "The casualty is stable and ready to be handed over. The report must be in order.",
    "options": [
      "Num 4, who looked after the scene",
      "Num 1, in one clear report in order",
      "Each Num reports their own body part",
      "The Num who treated the worst injury"
    ],
    "answer": 1,
    "note": "Num 1 gives the handover. The team works together, but only one person speaks at handover, in a clear order.",
    "active": true
  },
  {
    "id": "q13",
    "dim": "primary",
    "tag": "Primary survey",
    "stem": "What is DRABCD for?",
    "context": "Do not mix it up with the detailed check that comes after.",
    "options": [
      "A detailed head-to-toe check for all injuries",
      "Asking what happened and about past illnesses",
      "Taking a full set of readings for handover",
      "A quick check to find and treat life threats"
    ],
    "answer": 3,
    "note": "DRABCD is quick and looks for life threats. The detailed head-to-toe check is the Secondary Survey, and it only comes after.",
    "active": true
  },
  {
    "id": "q14",
    "dim": "primary",
    "tag": "Primary survey",
    "stem": "Which sentence about life-threatening problems is correct?",
    "context": "One sentence decides the mark.",
    "options": [
      "They stop other work and are treated first",
      "They are treated once the current body part is done",
      "They are written down and treated after Secondary Survey",
      "They are treated by Num 4 so others keep working"
    ],
    "answer": 0,
    "note": "Life threats come first and stop everything else. Anyone can spot one, but decisions still go through Num 1.",
    "active": true
  },
  {
    "id": "q15",
    "dim": "roles",
    "tag": "Team roles",
    "stem": "In Secondary Survey, the four Nums work at the same time. How should they work?",
    "context": "Working at the same time does not mean working alone.",
    "options": [
      "All four work together; findings are shared at handover",
      "Num 2 and 3 check while Num 1 and 4 wait to treat",
      "All four work together; key findings go to Num 1 at once",
      "Each Num checks and treats their own body part alone"
    ],
    "answer": 2,
    "note": "Everyone works at the same time, with one person to report to: Num 1.",
    "active": true
  }
];
