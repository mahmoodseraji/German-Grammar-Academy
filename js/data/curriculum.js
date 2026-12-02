// A1 topic order is transcribed from the supplied Grammatik leicht A1 table of contents.
// Lesson IDs are stable application identifiers; textbook wording is retained only as a syllabus reference.
export const levels = [
  { id: "A1", name: "Beginner", description: "Build the foundations of German grammar.", status: "active", unitCount: 6, lessonCount: 46 },
  { id: "A2", name: "Elementary", description: "Expand your grammar and express more complex ideas.", status: "coming-soon", unitCount: null, lessonCount: null },
  { id: "B1", name: "Intermediate", description: "Use German grammar with confidence in everyday situations.", status: "coming-soon", unitCount: null, lessonCount: null }
];

export const a1Units = [
  { id:"a1-a-verben", code:"A", title:"Verben & mehr", subtitle:"Build sentences and talk about actions, ability and plans.", lessons:[
    ["ich-und-du","Ich und du","Personal pronouns in the nominative; people"],
    ["sein","Ich bin Laura.","Conjugation of sein"],
    ["regular-verbs","Ich heiße Emma.","Regular verb conjugation"],
    ["haben","Ich habe einen Traum.","Conjugation of haben"],
    ["vowel-change","Sie isst gerne Pizza.","Verbs with vowel changes"],
    ["imperative","Geh! Geht! Gehen Sie!","The imperative"],
    ["separable-verbs","Ich stehe um sieben Uhr auf.","Separable verbs"],
    ["perfect-regular","Ich habe Deutsch gelernt.","Perfect tense: regular verbs with haben"],
    ["perfect-irregular","Wir haben Pommes frites gegessen.","Perfect tense: irregular verbs with haben"],
    ["perfect-sein","Wir sind Fahrrad gefahren.","Perfect tense: verbs with sein"],
    ["modal-koennen","Ihr könnt unsere Parkplätze benutzen.","Modal verb können"],
    ["modal-muessen","Muss ich mehr arbeiten?","Modal verb müssen"],
    ["modal-wollen-moechten","Was willst du werden?","Modal verbs wollen and möchten"],
    ["modal-duerfen","Wir dürfen viel sprechen.","Modal verb dürfen"],
    ["modal-sollen","Was soll ich denn tun?","Modal verb sollen"]
  ]},
  { id:"a1-b-nomen", code:"B", title:"Nomen & mehr", subtitle:"Understand gender, number and the first grammatical cases.", lessons:[
    ["gender","Der Film","Grammatical gender: masculine, neuter and feminine"],
    ["singular-plural","Äpfel und Birnen","Singular and plural"],
    ["nominative","Die Küche kostet nicht viel.","The nominative case"],
    ["accusative","Ich bestelle einen Salat.","The accusative case"],
    ["verbs-accusative","Ich nehme den Computer.","Verbs with an accusative complement"],
    ["dative","Die Boutique gehört einem Freund.","The dative case"],
    ["verbs-dative","Die Pizza schmeckt der Frau.","Verbs with a dative complement"]
  ]},
  { id:"a1-c-pronomen", code:"C", title:"Pronomen", subtitle:"Use personal and indefinite pronouns naturally.", lessons:[
    ["personal-nominative","Er ist viel zu klein.","Personal pronouns in the nominative"],
    ["personal-accusative","Ich liebe dich.","Personal pronouns in the accusative"],
    ["personal-dative","Gefällt mir.","Personal pronouns in the dative"],
    ["indefinite-pronouns","Nichts geht mehr!","Indefinite pronouns"]
  ]},
  { id:"a1-d-artikelwoerter", code:"D", title:"Artikelwörter", subtitle:"Choose articles that fit gender, number and meaning.", lessons:[
    ["definite-indefinite","Die Studentin kommt aus Nigeria.","Definite and indefinite articles"],
    ["negative-article","Nein, das ist auch kein Baum.","Indefinite and negative articles"],
    ["zero-article","Ich habe immer Orangensaft im Kühlschrank.","Zero article"],
    ["possessive-1","Meine Familie, deine Familie","Possessive articles 1"],
    ["possessive-2","Sein Haus, ihr Haus","Possessive articles 2"],
    ["possessive-3","Unser Pool, euer Apartment","Possessive articles 3"],
    ["possessive-4","Dein Team, Ihr Team","Possessive articles 4"]
  ]},
  { id:"a1-e-praepositionen", code:"E", title:"Präpositionen", subtitle:"Talk about places, time and the way you travel.", lessons:[
    ["local-in-aus-nach","Ich komme aus Berlin.","Local prepositions: in, aus and nach"],
    ["auf-in-dative","Ich wohne auf dem Land.","Local prepositions: auf and in + dative"],
    ["in-accusative","Wir gehen ins Kino.","Local preposition: in + accusative"],
    ["bei-zu-dative","Sie ist beim Training.","Local prepositions: bei and zu + dative"],
    ["temporal-um-an-in","Ich komme um 20 Uhr.","Temporal prepositions: um, an and in + dative"],
    ["vor-nach","Vor dem Spiel.","Temporal prepositions: vor and nach + dative"],
    ["mit-dative","Ich fahre mit dem Bus.","Modal preposition: mit + dative"]
  ]},
  { id:"a1-f-satz", code:"F", title:"Satz", subtitle:"Ask questions, build clear sentences and connect ideas.", lessons:[
    ["w-questions","Wie heißt du?","W-questions"],
    ["yes-no-questions","Ist die Wohnung noch frei?","Yes / no questions"],
    ["verb-position-two","Morgen fahre ich nach Paris.","Verb in position two"],
    ["sentence-bracket","Ich will jetzt Deutsch lernen.","The sentence bracket"],
    ["nicht-negation","Ich komme nicht.","Negation with nicht"],
    ["connectors","Die Sonne scheint und es ist warm.","Connectors: und, oder, aber and denn"]
  ]}
];

export const totalA1Lessons = a1Units.reduce((total, unit) => total + unit.lessons.length, 0);
export const findUnit = id => a1Units.find(unit => unit.id === id) || null;
export const findLesson = (unit, lessonId) => unit?.lessons.find(lesson => lesson[0] === lessonId) || null;