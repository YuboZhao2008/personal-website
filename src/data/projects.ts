export type ProjectStatus =
  | "BUILT"
  | "PROTOTYPE"
  | "TESTBED"
  | "RESEARCH PROTOTYPE";
export type FigureId =
  | "gate"
  | "tutor"
  | "pinch"
  | "roomread"
  | "tensor"
  | "warcraft";

export interface Project {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly category: string;
  readonly status: ProjectStatus;
  readonly tier: "featured" | "appendix";
  readonly given: string;
  readonly find: string;
  readonly solution: readonly string[];
  readonly limits: string;
  readonly result: string;
  readonly tags: readonly string[];
  readonly figure?: FigureId;
  readonly metric?: { readonly value: string; readonly context: string };
}

export const projects: readonly Project[] = [
  {
    id: "regression-gate",
    number: 1,
    title: "Code Review & Regression Gate Engine",
    category: "Verification · Developer tooling",
    status: "BUILT",
    tier: "featured",
    figure: "gate",
    given: "A change can pass code review and still break something.",
    find: "A way to mark a change “verified” only when it really works.",
    solution: [
      "A TypeScript engine that marks a change verified only when evidence is attached and its regression tests pass.",
      "Review is one input, not the final say: a single failing test keeps the change blocked.",
      "Demo: a blank task title should be rejected, but the API returns HTTP 201 instead of 400, so the change is blocked even though review passed.",
    ],
    limits: "Shown on one sample endpoint. The verdict is only as good as the tests it is given.",
    result: "Review passed + test failed = blocked.",
    tags: ["TypeScript", "Regression testing", "HTTP contract checks", "Code review"],
  },
  {
    id: "lecture-tutor",
    number: 2,
    title: "Lecture Tutor",
    category: "AI tutoring · Document grounding",
    status: "BUILT",
    tier: "featured",
    figure: "tutor",
    given: "Lecture PDFs are full of equations and diagrams, and general chatbots answer from outside the course.",
    find: "Answers about one specific equation or diagram that point back to the right page.",
    solution: [
      "Select an equation or diagram, ask a question, and get an answer with page citations.",
      "Click a citation to jump straight to that page.",
      "Search stays inside the course PDFs, and your reading position, selections and chat are saved.",
    ],
    limits: "Works on course PDFs that have been prepared for it.",
    result: "Every answer links to its source page.",
    tags: ["PDF workspace", "Retrieval", "Page citations", "Persistent state"],
  },
  {
    id: "pinch-pilot",
    number: 3,
    title: "Pinch Pilot",
    category: "Computer vision · Input systems",
    status: "BUILT",
    tier: "featured",
    figure: "pinch",
    given: "Webcam hand tracking drops frames, and a missed release can leave a mouse button stuck down.",
    find: "Control the Windows cursor with one hand and a webcam.",
    solution: [
      "An ordinary webcam tracks your hand and moves the Windows cursor.",
      "Pinch gestures, calibrated to your hand, click and scroll.",
      "If tracking drops, a safeguard releases any button that is being held.",
    ],
    limits: "Windows only. Separate from the drawing project (Problem 9).",
    result: "Releases held mouse input when tracking is lost in interactive mode.",
    tags: ["Computer vision", "Hand tracking", "Windows input", "Calibration"],
  },
  {
    id: "roomread",
    number: 4,
    title: "RoomRead",
    category: "AI research · Decision intelligence",
    status: "PROTOTYPE",
    tier: "featured",
    figure: "roomread",
    given: "Preparing a pitch means reading many public sources about one person, and it is hard to tell evidence from guesswork.",
    find: "A profile of the decision-maker where every claim links back to its source.",
    solution: [
      "Finds public sources with Exa, pulls transcripts with Supadata, and extracts structured claims with OpenAI.",
      "Every claim keeps its exact excerpt, URL and date. Contradictions are flagged, and claims with weak evidence are left out.",
      "Profiles are versioned in Supabase, and a pitch can be checked against the profile’s documented claims.",
    ],
    limits: "The prototype profile is built from Paul Graham’s essays, so it reflects his past writing, not his current views.",
    result: "No claim without a source.",
    tags: ["TypeScript", "Next.js / React", "Supabase", "Exa", "Supadata", "OpenAI"],
  },
  {
    id: "tensor-storage-diff",
    number: 5,
    title: "CPU Tensor Storage Diff",
    category: "ML systems · Memory tooling",
    status: "BUILT",
    tier: "featured",
    figure: "tensor",
    given: "In PyTorch, views share memory with the tensor they come from, while clones get their own copy, so adding up tensor sizes overcounts memory.",
    find: "Which tensors share memory, and how many unique bytes their backing buffers retain.",
    solution: [
      "A command-line tool that groups CPU tensors by the memory they share.",
      "It reports each tensor’s logical size and the unique CPU backing-storage bytes retained by the selected tensors, counting shared memory only once.",
    ],
    limits: "CPU tensors only.",
    result: "Shared memory is counted once.",
    tags: ["Python", "PyTorch", "CLI", "Memory profiling"],
  },
  {
    id: "warcraft-rl",
    number: 6,
    title: "Warcraft III Reinforcement Learning Testbed",
    category: "Reinforcement learning · Game AI",
    status: "TESTBED",
    tier: "featured",
    figure: "warcraft",
    given: "Warcraft III has no API for AI agents, and its scripting sandbox cannot talk to outside programs.",
    find: "A way for a Python agent to watch a battle and control units in real time.",
    solution: [
      "Lua scripts inside the game export live combat state; a Python–Lua bridge carries it out and brings the agent’s commands back.",
      "A command queue sends move, attack, stop and ability orders one at a time, without stale or repeated commands.",
      "Gym-style observations, actions and rewards (damage, kills, deaths, positioning) are set up for PPO training, starting with a Death Knight combat scenario.",
    ],
    limits: "A testbed, not a trained agent: learning is still in progress.",
    result: "The game can be controlled from Python.",
    tags: ["Python", "Lua", "Reinforcement learning", "PPO", "Game AI"],
  },
  {
    id: "brain-tumor",
    number: 7,
    title: "Brain Tumor MRI Classification",
    category: "Machine learning · Medical imaging",
    status: "RESEARCH PROTOTYPE",
    tier: "appendix",
    given: "Brain MRI datasets are small and uneven, so one overall accuracy number can hide weak classes.",
    find: "A small model whose results are checked class by class.",
    solution: [
      "Team project: a compact vision transformer (MiniMaxViT) in PyTorch.",
      "Data augmentation and class balancing to handle the uneven dataset.",
      "Evaluated per class with precision, recall, F1 and confusion matrices.",
    ],
    limits: "A research prototype, not a diagnostic tool. No metric values are reported here.",
    result: "Checked class by class, not by one number.",
    tags: ["Python", "PyTorch", "MiniMaxViT", "Vision Transformers", "Medical imaging"],
  },
  {
    id: "jarvis",
    number: 8,
    title: "Jarvis",
    category: "Agents · Multimodal systems",
    status: "BUILT",
    tier: "appendix",
    given: "Voice, text and camera input usually live in separate apps.",
    find: "One local assistant that understands all three and remembers context.",
    solution: [
      "A Python assistant that runs a local LLM through Ollama, with memory and external APIs.",
      "Speech-to-text and text-to-speech for voice; OpenCV for live camera input.",
    ],
    limits: "Built for personal use; it is only as capable as the local model it runs.",
    result: "Voice, text and vision in one assistant.",
    tags: ["Python", "Ollama / local LLM integration", "OpenCV", "Speech recognition", "Multimodal systems"],
  },
  {
    id: "gesture",
    number: 9,
    title: "Gesture-Controlled Drawing Interface",
    category: "Computer vision · Interaction",
    status: "BUILT",
    tier: "appendix",
    given: "Drawing in the air with your hand needs gestures that stay steady from frame to frame.",
    find: "Reliable draw, erase, switch-tool and snapshot gestures from a webcam.",
    solution: [
      "A Random Forest classifier reads 21 hand landmarks from MediaPipe, and your fingertip does the drawing.",
      "Smoothing and gesture-state logic keep it steady in real time.",
    ],
    limits: "Accuracy is measured on the project’s own test set.",
    result: "Open, closed and pointing hands mapped to tools.",
    metric: { value: "≈98%", context: "test accuracy on the project's test split" },
    tags: ["Python", "OpenCV", "MediaPipe", "scikit-learn"],
  },
  {
    id: "future-sim",
    number: 10,
    title: "Future-Sim",
    category: "Simulation · Predictive systems",
    status: "PROTOTYPE",
    tier: "appendix",
    given: "Seeing how a world could change means changing its rules and watching what happens.",
    find: "A simulation where you set the rules and step the world forward.",
    solution: [
      "A Python framework that represents a configurable world and simulates how it changes over time.",
    ],
    limits: "A prototype for exploring ideas, not a calibrated predictor.",
    result: "Change the rules, step the world forward.",
    tags: ["Python", "NumPy", "Pygame"],
  },
];

export const featuredProjects: readonly Project[] = projects.filter(
  (p) => p.tier === "featured",
);
export const appendixProjects: readonly Project[] = projects.filter(
  (p) => p.tier === "appendix",
);
