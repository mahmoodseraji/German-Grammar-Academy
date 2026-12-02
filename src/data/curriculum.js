// Curriculum metadata is deliberately separate from UI components.
// Lesson IDs remain stable so learner progress can be attached safely later.
export const levels = [
  { id: 'A1', name: 'Beginner', description: 'Build your foundations in German grammar.', status: 'active' },
  { id: 'A2', name: 'Elementary', description: 'Expand your grammar and express more complex ideas.', status: 'coming-soon' },
  { id: 'B1', name: 'Intermediate', description: 'Use German grammar with confidence in everyday situations.', status: 'coming-soon' }
];

export const a1Units = [
  {
    id: 'a1-verbs',
    number: '01',
    title: 'Verbs & verb forms',
    subtitle: 'Build sentences with the verbs you use every day.',
    topicRange: 'Lessons 1–15',
    lessonCount: 15,
    lessons: [
      'Personal pronouns',
      'The verb sein',
      'Regular verb conjugation',
      'The verb haben',
      'Verbs with vowel changes',
      'The imperative',
      'Separable verbs',
      'Perfect tense: regular verbs',
      'Perfect tense: irregular verbs',
      'Perfect tense: verbs with sein',
      'The modal verb können',
      'The modal verb müssen',
      'wollen and möchten',
      'The modal verb dürfen',
      'The modal verb sollen'
    ]
  },
  {
    id: 'a1-nouns',
    number: '02',
    title: 'Nouns & grammatical cases',
    subtitle: 'Understand gender, plural forms and the first German cases.',
    topicRange: 'Lessons 16–22',
    lessonCount: 7,
    lessons: [
      'Noun gender: der, das and die',
      'Singular and plural',
      'The nominative case',
      'The accusative case',
      'Verbs with an accusative object',
      'The dative case',
      'Verbs with a dative object'
    ]
  },
  {
    id: 'a1-pronouns',
    number: '03',
    title: 'Pronouns',
    subtitle: 'Replace nouns naturally and understand who does what.',
    topicRange: 'Lessons 23–28',
    lessonCount: 6,
    lessons: [
      'Personal pronouns in the nominative',
      'Personal pronouns in the accusative',
      'Personal pronouns in the dative',
      'Indefinite pronouns',
      'Reflexive pronouns',
      'Possessive pronouns'
    ]
  },
  {
    id: 'a1-articles-adjectives',
    number: '04',
    title: 'Articles & adjectives',
    subtitle: 'Choose the right article and describe people and things.',
    topicRange: 'Lessons 29–33',
    lessonCount: 5,
    lessons: [
      'Definite and indefinite articles',
      'Possessive articles',
      'Adjective basics',
      'Adjective endings: an introduction',
      'Demonstrative and negative articles'
    ]
  },
  {
    id: 'a1-prepositions',
    number: '05',
    title: 'Prepositions',
    subtitle: 'Talk about places, time and the way you travel.',
    topicRange: 'Lessons 34–40',
    lessonCount: 7,
    lessons: [
      'Places: in, aus and nach',
      'Places: auf and in + dative',
      'Movement: in + accusative',
      'bei and zu + dative',
      'Time: um, an and in',
      'Time: vor and nach',
      'Means: mit + dative'
    ]
  },
  {
    id: 'a1-sentences',
    number: '06',
    title: 'Sentence structure',
    subtitle: 'Ask questions, build clear sentences and connect ideas.',
    topicRange: 'Lessons 41–46',
    lessonCount: 6,
    lessons: [
      'W-questions',
      'Yes / no questions',
      'The verb in position two',
      'The sentence bracket',
      'Negation with nicht',
      'Connectors: und, oder, aber and denn'
    ]
  }
];

export const totalA1Lessons = a1Units.reduce((sum, unit) => sum + unit.lessonCount, 0);