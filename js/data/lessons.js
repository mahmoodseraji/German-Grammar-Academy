// Original A1 teaching material. Textbook titles are used only as syllabus references.
export const lessons = {
  "ich-und-du": {
    id: "ich-und-du", level: "A1", title: "Ich und du", grammar: "Personal pronouns in the nominative",
    goals: ["Recognise the subject of a simple German sentence.", "Choose the correct nominative personal pronoun.", "Introduce yourself and other people."],
    discover: {
      title: "A first meeting",
      story: "At a language course, people introduce themselves. Listen to the small conversation and notice the words that replace names.",
      lines: [
        { speaker: "Mia", de: "Hallo! Ich bin Mia.", en: "Hello! I am Mia." },
        { speaker: "Noah", de: "Hallo Mia, ich bin Noah. Und du?", en: "Hello Mia, I am Noah. And you?" },
        { speaker: "Mia", de: "Ich komme aus Berlin. Woher kommst du?", en: "I come from Berlin. Where are you from?" },
        { speaker: "Noah", de: "Ich komme aus Bonn. Wir lernen heute Deutsch.", en: "I come from Bonn. We are learning German today." }
      ],
      prompt: "Which word does Mia use when she talks about herself? Which word does she use when she talks to Noah?"
    },
    understand: {
      intro: "A personal pronoun replaces a person's name or a noun. In the nominative case, it is the subject: the person or thing that does the action, or the person/thing described by the verb.",
      table: [
        ["ich", "I", "Ich lerne Deutsch."],
        ["du", "you (one person, informal)", "Du wohnst in Berlin."],
        ["er", "he", "Er heißt Noah."],
        ["sie", "she", "Sie kommt aus Bonn."],
        ["es", "it", "Es ist ein Buch."],
        ["wir", "we", "Wir sprechen Deutsch."],
        ["ihr", "you (several people, informal)", "Ihr seid sehr nett."],
        ["sie", "they", "Sie lernen zusammen."],
        ["Sie", "you (formal: one or more people)", "Woher kommen Sie?"]
      ],
      notes: [
        { title: "Capital S means formal you", text: "Sie is always written with a capital S when it means formal you. The verb form is the same as the plural sie: Sie kommen." },
        { title: "sie has two meanings", text: "Lowercase sie can mean she or they. The verb and the context help you understand: sie kommt (she comes), sie kommen (they come)." },
        { title: "du and ihr are informal", text: "Use du with one person you know well. Use ihr when speaking informally to two or more people." }
      ],
      tip: "The nominative pronoun is the subject. Ask: Who is doing it? For example: Mia lernt. → Sie lernt."
    },
    practice: [
      { id: "p1", type: "choice", prompt: "___ heiße Lara. (I am called Lara.)", options: ["Ich", "Du", "Wir"], answer: "Ich", explanation: "Ich means I. Lara is speaking about herself, so ich is the subject." },
      { id: "p2", type: "choice", prompt: "Paul ist neu. ___ kommt aus Köln.", options: ["Sie", "Er", "Es"], answer: "Er", explanation: "Paul is a male person, so the pronoun is er." },
      { id: "p3", type: "choice", prompt: "Anna wohnt in Hamburg. ___ ist 25 Jahre alt.", options: ["Er", "Wir", "Sie"], answer: "Sie", explanation: "Anna is one female person, so use sie (she)." },
      { id: "p4", type: "choice", prompt: "Lisa und ich lernen Deutsch. ___ lernen jeden Tag.", options: ["Ihr", "Wir", "Sie"], answer: "Wir", explanation: "Lisa and I = we, so the pronoun is wir." },
      { id: "p5", type: "choice", prompt: "Tom und Ben, ___ seid heute sehr pünktlich!", options: ["ihr", "sie", "du"], answer: "ihr", explanation: "You are speaking informally to two people, so use ihr." },
      { id: "p6", type: "text", prompt: "Replace 'Frau Weber' with a formal pronoun: ___ kommen aus Österreich.", answers: ["Sie"], explanation: "Formal you is Sie with a capital S. The verb kommen agrees with Sie." },
      { id: "p7", type: "choice", prompt: "Which sentence uses the pronoun for 'they'?", options: ["Sie ist müde.", "Sie sind müde.", "Du bist müde."], answer: "Sie sind müde.", explanation: "sie (they) takes the plural verb form: sie sind. Capitalisation at the start of a sentence does not change the meaning." },
      { id: "p8", type: "choice", prompt: "Which pronoun replaces 'das Kind' in this sentence? Das Kind spielt.", options: ["er", "sie", "es"], answer: "es", explanation: "Das Kind is grammatically neuter (das), so the pronoun is es." }
    ],
    review: {
      summary: ["The nominative pronoun is the subject of the sentence.", "Use ich for I, du for one informal person, and ihr for several informal people.", "Use er / sie / es for he / she / it, wir for we, and sie for they.", "Formal Sie always has a capital S."],
      challenge: "Complete this introduction: Guten Tag. ___ heiße Daniel. Woher kommen ___? (formal)"
    }
  }
};

export const getLesson = id => lessons[id] || null;
