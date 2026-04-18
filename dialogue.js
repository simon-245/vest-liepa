const dialogue = {
  1: {
    text: "We must follow Europe.",
    responses: [2, 3, 4]
  },
  2: {
    text: "But we must stay close to the people.",
    correct: true,
    next: 5
  },
  3: {
    text: "Art must not serve anyone.",
    correct: false
  },
  4: {
    text: "Europe is not the only path.",
    correct: true,
    next: 6
  },
  5: {
    text: "Then literature must reflect real life.",
    responses: [7, 8]
  },
  6: {
    text: "We believed in Europe too much.",
    responses: [7]
  },
  7: {
    text: "We learned to speak... correctly.",
    hidden: true,
    correct: true
  },
  8: {
    text: "Literature must serve ideology.",
    correct: false
  }
};