import type { Fact, Flashcard } from "./types";

export interface LibraryQuestion {
  question: string;
  correct: string;
  wrong: [string, string, string];
  explanation: string;
}

/**
 * Built-in demo topics. Flashcards and quiz hold 6 items ordered easy to hard:
 * School and Quick Revision use the first 5, College uses the last 5.
 */
export interface LibraryTopic {
  title: string;
  keywords: string[];
  summary: { school: string[]; college: string[]; quick: string[] };
  facts: Fact[];
  collegeFacts: Fact[];
  flashcards: Flashcard[];
  quiz: LibraryQuestion[];
}

export const LIBRARY: LibraryTopic[] = [
  {
    title: "Photosynthesis",
    keywords: ["photosynth"],
    summary: {
      school: [
        "Photosynthesis is how green plants make their own food using sunlight.",
        "Plants take in carbon dioxide from the air and water from the soil.",
        "Chlorophyll, the green pigment in leaves, traps the light energy.",
        "The plant makes glucose (a sugar) for food and releases oxygen.",
        "It happens mainly in the chloroplasts of leaf cells.",
      ],
      college: [
        "Photosynthesis converts light energy into chemical energy stored in glucose, inside chloroplasts.",
        "Light-dependent reactions in the thylakoid membranes split water, release O₂ and make ATP and NADPH.",
        "The Calvin cycle in the stroma uses ATP and NADPH to fix CO₂ into sugar, using the enzyme RuBisCO.",
        "Electrons flow from Photosystem II (P680) to Photosystem I (P700) along the electron transport chain.",
        "The rate is limited by light intensity, CO₂ concentration and temperature.",
      ],
      quick: [
        "Plants make food from light, CO₂ and water.",
        "Chlorophyll in chloroplasts traps light.",
        "Products: glucose + oxygen.",
        "Two stages: light reactions, then Calvin cycle.",
      ],
    },
    facts: [
      { kind: "formula", label: "Overall equation", value: "6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂" },
      { kind: "term", label: "Chlorophyll", value: "Green pigment that absorbs light (mostly red and blue)." },
      { kind: "term", label: "Chloroplast", value: "Cell organelle where photosynthesis takes place." },
      { kind: "term", label: "Stomata", value: "Tiny leaf pores that let CO₂ in and O₂ out." },
      { kind: "date", label: "1779", value: "Jan Ingenhousz shows plants need light to release oxygen." },
    ],
    collegeFacts: [
      { kind: "term", label: "Light reactions", value: "Thylakoid membranes: make ATP, NADPH and O₂." },
      { kind: "term", label: "Calvin cycle", value: "Stroma: fixes CO₂ into G3P using ATP and NADPH." },
      { kind: "term", label: "RuBisCO", value: "Enzyme that attaches CO₂ to RuBP (carbon fixation)." },
    ],
    flashcards: [
      { question: "What gas do plants take in for photosynthesis?", answer: "Carbon dioxide (CO₂)." },
      { question: "What gas is released during photosynthesis?", answer: "Oxygen (O₂)." },
      { question: "Which pigment traps light energy?", answer: "Chlorophyll." },
      { question: "Where in the cell does photosynthesis happen?", answer: "In the chloroplasts." },
      { question: "What sugar is produced by photosynthesis?", answer: "Glucose (C₆H₁₂O₆)." },
      { question: "Where does the Calvin cycle take place?", answer: "In the stroma of the chloroplast." },
    ],
    quiz: [
      {
        question: "What is the main source of energy for photosynthesis?",
        correct: "Sunlight",
        wrong: ["Soil minerals", "Oxygen", "Wind"],
        explanation: "Light energy drives the whole process.",
      },
      {
        question: "Which two raw materials do plants need for photosynthesis?",
        correct: "Carbon dioxide and water",
        wrong: ["Oxygen and glucose", "Nitrogen and water", "Oxygen and carbon dioxide"],
        explanation: "CO₂ comes from the air and water from the soil.",
      },
      {
        question: "Which pigment makes leaves green and absorbs light?",
        correct: "Chlorophyll",
        wrong: ["Haemoglobin", "Melanin", "Carotene"],
        explanation: "Chlorophyll absorbs red and blue light and reflects green.",
      },
      {
        question: "What are the products of photosynthesis?",
        correct: "Glucose and oxygen",
        wrong: ["Carbon dioxide and water", "Starch and nitrogen", "Glucose and carbon dioxide"],
        explanation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.",
      },
      {
        question: "Through which structures does carbon dioxide enter a leaf?",
        correct: "Stomata",
        wrong: ["Root hairs", "Xylem vessels", "Petals"],
        explanation: "Stomata are pores, mostly on the underside of the leaf.",
      },
      {
        question: "Where do the light-dependent reactions take place?",
        correct: "Thylakoid membranes",
        wrong: ["Stroma", "Mitochondria", "Cell wall"],
        explanation: "The Calvin cycle happens in the stroma; light reactions in the thylakoids.",
      },
    ],
  },
  {
    title: "Newton's Laws of Motion",
    keywords: ["newton", "laws of motion"],
    summary: {
      school: [
        "Newton's three laws explain how forces change the way things move.",
        "First law: an object stays still or keeps moving steadily unless a force acts on it.",
        "Second law: a bigger force gives more acceleration; a bigger mass gives less.",
        "Third law: every push or pull has an equal push or pull back in the opposite direction.",
        "Together they explain everyday things like seat belts, kicking a ball and rockets.",
      ],
      college: [
        "Newton's laws describe the motion of bodies in inertial reference frames.",
        "First law: with zero net force, velocity stays constant (inertia).",
        "Second law: net force equals the rate of change of momentum, F = dp/dt, or F = ma for constant mass.",
        "Third law: forces come in pairs acting on different bodies, equal in size and opposite in direction.",
        "They break down at speeds near light and at atomic scales, where relativity and quantum mechanics take over.",
      ],
      quick: [
        "1st: no net force → no change in motion.",
        "2nd: F = ma.",
        "3rd: every action has an equal, opposite reaction.",
        "Mass resists acceleration (inertia).",
      ],
    },
    facts: [
      { kind: "formula", label: "Second law", value: "F = m × a" },
      { kind: "formula", label: "Weight", value: "W = m × g (g ≈ 9.8 m/s² on Earth)" },
      { kind: "formula", label: "Unit of force", value: "1 N = 1 kg·m/s²" },
      { kind: "term", label: "Inertia", value: "Tendency of an object to resist a change in its motion." },
      { kind: "date", label: "1687", value: "Newton publishes the laws in the Principia." },
    ],
    collegeFacts: [
      { kind: "formula", label: "Momentum", value: "p = m × v" },
      { kind: "formula", label: "General second law", value: "F = dp/dt" },
      { kind: "term", label: "Inertial frame", value: "A reference frame that is not accelerating." },
    ],
    flashcards: [
      { question: "State Newton's first law.", answer: "An object stays at rest or in uniform motion unless a net force acts on it." },
      { question: "What is the formula for Newton's second law?", answer: "F = m × a" },
      { question: "State Newton's third law.", answer: "Every action has an equal and opposite reaction." },
      { question: "What is the SI unit of force?", answer: "The newton (N)." },
      { question: "What is inertia?", answer: "The tendency of an object to resist changes in its motion." },
      { question: "How is momentum calculated?", answer: "p = m × v (mass times velocity)." },
    ],
    quiz: [
      {
        question: "A 2 kg object accelerates at 3 m/s². What is the net force on it?",
        correct: "6 N",
        wrong: ["5 N", "1.5 N", "0.67 N"],
        explanation: "F = m × a = 2 × 3 = 6 N.",
      },
      {
        question: "Which law explains why passengers lurch forward when a bus brakes?",
        correct: "First law (inertia)",
        wrong: ["Second law", "Third law", "Law of gravitation"],
        explanation: "The passengers keep moving until a force stops them.",
      },
      {
        question: "A rocket moves up because exhaust gases are pushed down. Which law is this?",
        correct: "Third law",
        wrong: ["First law", "Second law", "Law of inertia"],
        explanation: "Action (gas pushed down) and reaction (rocket pushed up) are equal and opposite.",
      },
      {
        question: "If the same force acts on a heavier object, its acceleration is…",
        correct: "Smaller",
        wrong: ["Larger", "The same", "Zero"],
        explanation: "a = F ÷ m, so more mass means less acceleration.",
      },
      {
        question: "What is the SI unit of force?",
        correct: "Newton",
        wrong: ["Joule", "Watt", "Pascal"],
        explanation: "1 N = 1 kg·m/s².",
      },
      {
        question: "A 1200 kg car needs to accelerate at 2.5 m/s². What net force is needed?",
        correct: "3000 N",
        wrong: ["480 N", "1202.5 N", "300 N"],
        explanation: "F = m × a = 1200 × 2.5 = 3000 N.",
      },
    ],
  },
  {
    title: "The French Revolution",
    keywords: ["french rev"],
    summary: {
      school: [
        "The French Revolution (1789–1799) was when the people of France overthrew their king.",
        "People were angry about high taxes, food shortages and an unfair class system.",
        "It began in 1789, when a crowd stormed the Bastille prison in Paris.",
        "France became a republic and King Louis XVI was executed in 1793.",
        "It ended when Napoleon Bonaparte took power in 1799, but its ideas of liberty and equality spread widely.",
      ],
      college: [
        "The Revolution (1789–1799) ended absolute monarchy and the feudal privileges of the Ancien Régime.",
        "Causes included a state debt crisis, bad harvests, Enlightenment ideas and resentment of noble privilege.",
        "The Third Estate formed the National Assembly, which issued the Declaration of the Rights of Man in August 1789.",
        "Radicalisation led to the Republic (1792), the king's execution and the Jacobin Reign of Terror (1793–94).",
        "The Directory's instability let Napoleon seize power in the coup of 18 Brumaire (November 1799).",
      ],
      quick: [
        "1789–1799: France overthrows its monarchy.",
        "Causes: debt, hunger, inequality.",
        "Bastille stormed 14 July 1789.",
        "Ends with Napoleon's coup in 1799.",
      ],
    },
    facts: [
      { kind: "date", label: "14 July 1789", value: "Storming of the Bastille." },
      { kind: "date", label: "August 1789", value: "Declaration of the Rights of Man and of the Citizen." },
      { kind: "date", label: "September 1792", value: "France is declared a republic." },
      { kind: "date", label: "21 January 1793", value: "Louis XVI is executed." },
      { kind: "date", label: "November 1799", value: "Napoleon takes power; the Revolution ends." },
      { kind: "term", label: "Third Estate", value: "The common people: everyone who was not clergy or nobility." },
    ],
    collegeFacts: [
      { kind: "date", label: "20 June 1789", value: "Tennis Court Oath." },
      { kind: "term", label: "Jacobins", value: "Radical political club led by Robespierre." },
      { kind: "term", label: "Reign of Terror", value: "1793–94: mass executions of suspected enemies of the Revolution." },
    ],
    flashcards: [
      { question: "In what year did the French Revolution begin?", answer: "1789." },
      { question: "Which prison was stormed on 14 July 1789?", answer: "The Bastille." },
      { question: "Who was king of France when the Revolution began?", answer: "Louis XVI." },
      { question: "What was the motto of the Revolution?", answer: "Liberty, Equality, Fraternity." },
      { question: "Who took power in 1799, ending the Revolution?", answer: "Napoleon Bonaparte." },
      { question: "Who led the Jacobins during the Reign of Terror?", answer: "Maximilien Robespierre." },
    ],
    quiz: [
      {
        question: "Which event is seen as the start of the French Revolution?",
        correct: "Storming of the Bastille",
        wrong: ["Battle of Waterloo", "Execution of Louis XVI", "Coronation of Napoleon"],
        explanation: "The Bastille was stormed on 14 July 1789.",
      },
      {
        question: "Which group made up the common people of France?",
        correct: "Third Estate",
        wrong: ["First Estate", "Second Estate", "The Directory"],
        explanation: "The First Estate was the clergy and the Second the nobility.",
      },
      {
        question: "In which year was Louis XVI executed?",
        correct: "1793",
        wrong: ["1789", "1799", "1804"],
        explanation: "He was executed by guillotine on 21 January 1793.",
      },
      {
        question: "Which document set out the rights of citizens in 1789?",
        correct: "Declaration of the Rights of Man and of the Citizen",
        wrong: ["Magna Carta", "Napoleonic Code", "Treaty of Versailles"],
        explanation: "The National Assembly adopted it in August 1789.",
      },
      {
        question: "Who ended the Revolution by taking power in 1799?",
        correct: "Napoleon Bonaparte",
        wrong: ["Robespierre", "Louis XVIII", "Lafayette"],
        explanation: "Napoleon's coup of 18 Brumaire overthrew the Directory.",
      },
      {
        question: "What was the period of mass executions in 1793–94 called?",
        correct: "Reign of Terror",
        wrong: ["Great Fear", "Hundred Days", "Thermidorian Reaction"],
        explanation: "It was led by the Jacobins and the Committee of Public Safety.",
      },
    ],
  },
];

export const EXAMPLE_TOPICS = ["Photosynthesis", "Newton's Laws", "French Revolution"] as const;

/** Study-technique questions used to fill a quiz when the input gives too little to ask about. */
export const STUDY_QUESTIONS: LibraryQuestion[] = [
  {
    question: "Which revision method helps long-term memory the most?",
    correct: "Testing yourself (active recall)",
    wrong: ["Re-reading the chapter", "Highlighting every line", "Copying notes word for word"],
    explanation: "Pulling facts out of memory strengthens them more than reading again.",
  },
  {
    question: "What does spaced repetition mean?",
    correct: "Reviewing material at growing intervals",
    wrong: ["Studying everything the night before", "Reading with gaps between words", "Taking a break every five minutes"],
    explanation: "Reviewing after 1 day, 3 days, a week and so on slows forgetting.",
  },
  {
    question: "What is the best way to use past exam papers?",
    correct: "Answer them under timed conditions, then check the answers",
    wrong: ["Read the answers first", "Only look at the easy questions", "Save them for after the exam"],
    explanation: "Timed practice shows what you know and builds exam speed.",
  },
  {
    question: "What belongs on a one-page cheat sheet?",
    correct: "Only key formulas, dates and terms",
    wrong: ["Every paragraph of the textbook", "Only diagrams", "Only the chapter titles"],
    explanation: "A cheat sheet works because it is short enough to scan in a minute.",
  },
  {
    question: "You are stuck on an exam question. What should you do?",
    correct: "Move on and come back to it later",
    wrong: ["Stay on it until time runs out", "Leave the exam", "Erase your other answers"],
    explanation: "Collect the marks you can get first, then return with the time left.",
  },
];
