// Original A1 teaching material. The supplied textbook defines topic coverage only;
// all explanations, dialogues and exercises below are newly authored for Grammar Academy.
const makeLesson = (id, title, grammar, lines, intro, table, notes, practice, summary, challenge, discoverTitle = "A situation from everyday life") => ({
  id, level: "A1", title, grammar,
  goals: ["Understand the grammar pattern in context.", "Recognise and use the form in simple everyday German.", "Apply the rule in short spoken and written sentences."],
  discover: {
    title: discoverTitle,
    story: "Read the short conversation. Notice the verb forms and how they change with the subject.",
    lines: lines.map(([speaker, de, en]) => ({ speaker, de, en })),
    prompt: "Which words or endings change? What information do they give you?"
  },
  understand: { title: grammar, intro, table, notes, tip: notes[0]?.text || "Look at the subject and the verb together." },
  practice, review: { summary, challenge }
});

export const lessons = {
  "ich-und-du": {
    id: "ich-und-du", level: "A1", title: "Ich und du", grammar: "Personal pronouns in the nominative",
    goals: ["Recognise the subject of a simple German sentence.", "Choose the correct nominative personal pronoun.", "Introduce yourself and other people."],
    discover: { title: "A first meeting", story: "At a language course, people introduce themselves. Notice the words that replace names.", lines: [
      { speaker: "Mia", de: "Hallo! Ich bin Mia.", en: "Hello! I am Mia." },
      { speaker: "Noah", de: "Hallo Mia, ich bin Noah. Und du?", en: "Hello Mia, I am Noah. And you?" },
      { speaker: "Mia", de: "Ich komme aus Berlin. Woher kommst du?", en: "I come from Berlin. Where are you from?" },
      { speaker: "Noah", de: "Ich komme aus Bonn. Wir lernen heute Deutsch.", en: "I come from Bonn. We are learning German today." }
    ], prompt: "Which word does Mia use when she talks about herself? Which word does she use when she talks to Noah?" },
    understand: { title: "The nominative personal pronouns", intro: "A personal pronoun replaces a person's name or a noun. In the nominative case, it is the subject: the person or thing that does the action, or the person/thing described by the verb.", table: [
      ["ich","I","Ich lerne Deutsch."],["du","you (one person, informal)","Du wohnst in Berlin."],["er","he","Er heißt Noah."],["sie","she","Sie kommt aus Bonn."],["es","it","Es ist ein Buch."],["wir","we","Wir sprechen Deutsch."],["ihr","you (several people, informal)","Ihr seid sehr nett."],["sie","they","Sie lernen zusammen."],["Sie","you (formal)","Woher kommen Sie?"]
    ], notes: [
      {title:"Capital S means formal you",text:"Sie is written with a capital S when it means formal you. The verb form is the same as the plural sie: Sie kommen."},
      {title:"sie has two meanings",text:"Lowercase sie can mean she or they. The verb and context help: sie kommt (she comes), sie kommen (they come)."},
      {title:"du and ihr are informal",text:"Use du with one person you know well. Use ihr when speaking informally to two or more people."}
    ], tip:"The nominative pronoun is the subject. Ask: Who is doing it? Mia lernt. → Sie lernt." },
    practice: [
      {id:"p1",type:"choice",prompt:"___ heiße Lara. (I am called Lara.)",options:["Ich","Du","Wir"],answer:"Ich",explanation:"Ich means I. Lara is speaking about herself."},
      {id:"p2",type:"choice",prompt:"Paul ist neu. ___ kommt aus Köln.",options:["Sie","Er","Es"],answer:"Er",explanation:"Paul is one male person, so use er."},
      {id:"p3",type:"choice",prompt:"Anna wohnt in Hamburg. ___ ist 25 Jahre alt.",options:["Er","Wir","Sie"],answer:"Sie",explanation:"Anna is one female person, so use sie."},
      {id:"p4",type:"choice",prompt:"Lisa und ich lernen Deutsch. ___ lernen jeden Tag.",options:["Ihr","Wir","Sie"],answer:"Wir",explanation:"Lisa and I means we: wir."},
      {id:"p5",type:"choice",prompt:"Tom und Ben, ___ seid heute pünktlich!",options:["ihr","sie","du"],answer:"ihr",explanation:"You are speaking informally to two people: ihr."},
      {id:"p6",type:"text",prompt:"Use the formal pronoun: Frau Weber, ___ kommen aus Österreich.",answers:["Sie"],explanation:"Formal you is Sie with a capital S."},
      {id:"p7",type:"choice",prompt:"Which sentence means 'They are tired'?",options:["Sie ist müde.","Sie sind müde.","Du bist müde."],answer:"Sie sind müde.",explanation:"sie (they) takes the plural verb form sind."},
      {id:"p8",type:"choice",prompt:"Das Kind spielt. Which pronoun replaces 'das Kind'?",options:["er","sie","es"],answer:"es",explanation:"Kind is grammatically neuter: das Kind, so use es."}
    ],
    review:{summary:["The nominative pronoun is the subject of the sentence.","Use du for one informal person and ihr for several informal people.","Use er, sie or es for a person or thing in the singular.","Formal Sie always has a capital S."],challenge:"Complete: Guten Tag. ___ heiße Daniel. Woher kommen ___? (formal)"}
  },
  "sein": makeLesson("sein","Ich bin Laura.","The verb sein (to be)",[
    ["Laura","Ich bin Laura. Ich bin 24 Jahre alt.","I am Laura. I am 24 years old."],
    ["Ben","Bist du neu hier?","Are you new here?"],
    ["Laura","Ja, ich bin neu. Wir sind in einem Deutschkurs.","Yes, I am new. We are in a German course."],
    ["Ben","Meine Freunde sind auch hier.","My friends are here too."]
  ],"Sein is an important irregular verb. It connects a subject with information about identity, age, origin, occupation or a state. Its forms must be learned because they do not follow the regular -en pattern.",[
    ["ich bin","I am","Ich bin müde."],["du bist","you are","Du bist freundlich."],["er/sie/es ist","he/she/it is","Sie ist Ärztin."],["wir sind","we are","Wir sind in Berlin."],["ihr seid","you are (plural)","Ihr seid pünktlich."],["sie/Sie sind","they are / you are (formal)","Sie sind willkommen."]
  ],[
    {title:"Learn the irregular forms",text:"The forms bin, bist, ist and seid are special. Do not say ich sein or du sein."},
    {title:"Use sein for identity and description",text:"Ich bin Student. Sie ist nett. Wir sind müde. The noun or adjective describes the subject."},
    {title:"Age and origin",text:"German uses sein for age and location/origin descriptions: Ich bin 30 Jahre alt. Er ist aus Spanien."}
  ],[
    {id:"s1",type:"choice",prompt:"Ich ___ heute glücklich.",options:["bin","bist","ist"],answer:"bin",explanation:"The form for ich is bin."},
    {id:"s2",type:"choice",prompt:"Du ___ sehr nett.",options:["seid","bist","sind"],answer:"bist",explanation:"The form for du is bist."},
    {id:"s3",type:"choice",prompt:"Mila ___ Lehrerin.",options:["sind","ist","bin"],answer:"ist",explanation:"Er, sie and es take ist."},
    {id:"s4",type:"choice",prompt:"Wir ___ heute zu Hause.",options:["seid","sind","ist"],answer:"sind",explanation:"The form for wir is sind."},
    {id:"s5",type:"choice",prompt:"Kinder, ihr ___ sehr laut!",options:["ist","sind","seid"],answer:"seid",explanation:"The form for ihr is seid."},
    {id:"s6",type:"text",prompt:"Complete: Herr Klein, ___ Sie Herr Müller?",answers:["sind"],explanation:"Formal Sie takes sind."},
    {id:"s7",type:"choice",prompt:"Choose the correct sentence.",options:["Ich bin 22 Jahre alt.","Ich bist 22 Jahre alt.","Ich sind 22 Jahre alt."],answer:"Ich bin 22 Jahre alt.",explanation:"Use bin with ich."}
  ],["Sein is irregular and its forms must be memorised.","Match the verb to the subject: ich bin, du bist, er/sie/es ist.","Use sein for identity, age, origin and descriptions."],"Complete: Hallo, ich ___ Sara und ich ___ 19 Jahre alt."),
  "regular-verbs": makeLesson("regular-verbs","Ich heiße Emma.","Regular verbs in the present tense",[
    ["Emma","Ich lerne Deutsch und ich wohne in Leipzig.","I learn German and live in Leipzig."],
    ["Omar","Lernst du auch am Abend?","Do you also study in the evening?"],
    ["Emma","Ja. Mein Bruder arbeitet auch. Wir lernen zusammen.","Yes. My brother works too. We study together."],
    ["Omar","Und eure Eltern?","And your parents?"]
  ],"Most German verbs form the present tense by removing -en (or -n) from the infinitive and adding an ending. The ending shows who performs the action.",[
    ["ich -e","I","ich lerne"],["du -st","you (singular)","du lernst"],["er/sie/es -t","he/she/it","er lernt"],["wir -en","we","wir lernen"],["ihr -t","you (plural)","ihr lernt"],["sie/Sie -en","they / formal you","Sie lernen"]
  ],[
    {title:"Find the verb stem",text:"For lernen, remove -en: the stem is lern-. Add the personal ending to this stem."},
    {title:"Stems ending in -t or -d",text:"A small e is often added before -st or -t to make pronunciation easier: du arbeitest, er arbeitet."},
    {title:"Stems ending in s, ß, x or z",text:"The du ending is usually only -t: du heißt, du tanzt. The extra s is not added."}
  ],[
    {id:"r1",type:"choice",prompt:"Ich ___ in Berlin. (wohnen)",options:["wohne","wohnst","wohnt"],answer:"wohne",explanation:"The ich ending is -e: ich wohne."},
    {id:"r2",type:"choice",prompt:"Du ___ sehr schnell. (lernen)",options:["lerne","lernst","lernt"],answer:"lernst",explanation:"The du ending is -st."},
    {id:"r3",type:"choice",prompt:"Er ___ in einem Büro. (arbeiten)",options:["arbeitet","arbeitst","arbeite"],answer:"arbeitet",explanation:"With a stem ending in -t, add an e: er arbeitet."},
    {id:"r4",type:"choice",prompt:"Wir ___ jeden Tag Deutsch. (üben)",options:["übt","übe","üben"],answer:"üben",explanation:"The wir ending is -en."},
    {id:"r5",type:"choice",prompt:"Ihr ___ heute Fußball. (spielen)",options:["spielt","spielen","spielst"],answer:"spielt",explanation:"The ihr ending is -t."},
    {id:"r6",type:"text",prompt:"Complete: Frau Meier, ___ Sie in München? (wohnen)",answers:["wohnen"],explanation:"sie (they) and formal Sie use the infinitive ending -en."},
    {id:"r7",type:"choice",prompt:"Choose the correct form: du ___ (heißen).",options:["heißst","heißt","heiße"],answer:"heißt",explanation:"After ß, the du form uses -t: du heißt."}
  ],["Remove -en to find the stem of most regular verbs.","Add the ending that matches the subject.","Watch for pronunciation changes after stems ending in -t or -d."],"Write the correct form: Meine Schwester ___ in Hamburg. (wohnen)"),
  "haben": makeLesson("haben","Ich habe einen Traum.","The verb haben (to have)",[
    ["Nora","Ich habe eine kleine Wohnung.","I have a small apartment."],
    ["Ali","Hast du auch einen Balkon?","Do you also have a balcony?"],
    ["Nora","Nein, aber wir haben einen Garten.","No, but we have a garden."],
    ["Ali","Meine Nachbarn haben zwei Katzen.","My neighbours have two cats."]
  ],"Haben means to have. It is very common for possession, relationships, needs and everyday expressions. Its present-tense forms are partly irregular.",[
    ["ich habe","I have","Ich habe Zeit."],["du hast","you have","Du hast Glück."],["er/sie/es hat","he/she/it has","Er hat einen Bruder."],["wir haben","we have","Wir haben Hunger."],["ihr habt","you (plural) have","Ihr habt eine Frage."],["sie/Sie haben","they / formal you have","Sie haben heute frei."]
  ],[
    {title:"Notice the missing b",text:"The forms du hast and er/sie/es hat are irregular. The b from haben disappears."},
    {title:"Haben + noun",text:"Haben is often followed by a noun: Zeit haben, Hunger haben, eine Frage haben."},
    {title:"The subject controls the form",text:"Even when the object changes, the verb agrees with the subject: Ich habe ein Buch. Wir haben Bücher."}
  ],[
    {id:"h1",type:"choice",prompt:"Ich ___ heute viel Zeit.",options:["habe","hast","hat"],answer:"habe",explanation:"The ich form is habe."},
    {id:"h2",type:"choice",prompt:"Du ___ einen Bruder.",options:["haben","hast","habt"],answer:"hast",explanation:"The du form is hast."},
    {id:"h3",type:"choice",prompt:"Meine Mutter ___ ein Auto.",options:["haben","hat","hast"],answer:"hat",explanation:"Meine Mutter = sie, so use hat."},
    {id:"h4",type:"choice",prompt:"Wir ___ morgen einen Termin.",options:["habt","hat","haben"],answer:"haben",explanation:"The wir form is haben."},
    {id:"h5",type:"choice",prompt:"Ihr ___ eine gute Idee.",options:["habt","haben","hat"],answer:"habt",explanation:"The ihr form is habt."},
    {id:"h6",type:"text",prompt:"Complete formally: Herr Braun, ___ Sie einen Moment Zeit?",answers:["haben"],explanation:"Formal Sie uses haben."},
    {id:"h7",type:"choice",prompt:"Which sentence is correct?",options:["Er habe Hunger.","Er hat Hunger.","Er hast Hunger."],answer:"Er hat Hunger.",explanation:"Er takes hat."}
  ],["Haben means to have and is used in many everyday expressions.","The forms hast and hat are irregular.","The verb form agrees with the subject, not the object."],"Complete: Wir ___ heute keine Zeit, aber du ___ Zeit."),
  "vowel-change": makeLesson("vowel-change","Sie isst gerne Pizza.","Present-tense verbs with vowel changes",[
    ["Lena","Ich esse gern Gemüse, aber mein Bruder isst lieber Pizza.","I like eating vegetables, but my brother prefers pizza."],
    ["Max","Was nimmst du heute?","What are you having today?"],
    ["Lena","Ich nehme einen Salat. Und du?","I am having a salad. And you?"],
    ["Max","Ich nehme eine Suppe.","I am having a soup."]
  ],"Some common verbs change their stem vowel in the du and er/sie/es forms. The other present-tense endings usually stay regular.",[
    ["essen","to eat","du isst · er isst"],["nehmen","to take","du nimmst · er nimmt"],["sprechen","to speak","du sprichst · er spricht"],["fahren","to travel/drive","du fährst · er fährt"],["lesen","to read","du liest · er liest"],["sehen","to see","du siehst · er sieht"]
  ],[
    {title:"The change is limited",text:"For these verbs, the vowel change normally appears only with du and er/sie/es. We say ich esse, but du isst."},
    {title:"Common patterns",text:"e often changes to i or ie: sprechen → du sprichst; lesen → du liest. a often changes to ä: fahren → du fährst."},
    {title:"Do not change every verb",text:"Not every verb with e or a changes its vowel. Learn which verbs are irregular rather than applying the rule to all verbs."}
  ],[
    {id:"v1",type:"choice",prompt:"Du ___ gern Pizza. (essen)",options:["esst","isst","essst"],answer:"isst",explanation:"essen changes e to i in the du form: du isst."},
    {id:"v2",type:"choice",prompt:"Er ___ den Bus. (nehmen)",options:["nimmt","nehmt","nimmtst"],answer:"nimmt",explanation:"nehmen changes e to i: er nimmt."},
    {id:"v3",type:"choice",prompt:"Sie ___ sehr gut Deutsch. (sprechen)",options:["spricht","sprecht","sprechst"],answer:"spricht",explanation:"sprechen changes e to i: sie spricht."},
    {id:"v4",type:"choice",prompt:"Du ___ nach Berlin. (fahren)",options:["fahrt","fährst","fahrest"],answer:"fährst",explanation:"fahren changes a to ä: du fährst."},
    {id:"v5",type:"choice",prompt:"Er ___ jeden Abend ein Buch. (lesen)",options:["lest","liest","lesst"],answer:"liest",explanation:"lesen changes e to ie: er liest."},
    {id:"v6",type:"text",prompt:"Complete: Du ___ den Film. (sehen)",answers:["siehst"],explanation:"sehen changes e to ie: du siehst."},
    {id:"v7",type:"choice",prompt:"Choose the correct sentence.",options:["Wir isst zusammen.","Ich esse gern Obst.","Ihr nimmt den Zug."],answer:"Ich esse gern Obst.",explanation:"The vowel change does not occur with ich; wir and ihr also keep their normal stems."}
  ],["Some common verbs change their stem vowel in du and er/sie/es.","e can change to i or ie; a can change to ä.","The other persons usually keep the original stem vowel."],"Complete both forms: Ich ___ Brot. Mein Bruder ___ Brot. (essen)"),
  "imperative": makeLesson("imperative","Geh! Geht! Gehen Sie!","The imperative (commands and requests)",[
    ["Teacher","Öffnet bitte eure Bücher!","Please open your books!"],
    ["Mia","Entschuldigung, was sollen wir lesen?","Excuse me, what should we read?"],
    ["Teacher","Lies den ersten Text, Mia. Lesen Sie bitte den zweiten Text, Herr Braun.","Read the first text, Mia. Please read the second text, Mr Braun."],
    ["Mia","Alles klar!","All right!"]
  ],"The imperative is used to give instructions, make requests or tell someone what to do. German has different forms for one informal person, several informal people and formal Sie.",[
    ["du","verb stem, usually","Komm bitte!"],["ihr","ihr form without ihr","Kommt bitte!"],["Sie","infinitive + Sie","Kommen Sie bitte!"],["wir","infinitive + wir","Gehen wir!"]
  ],[
    {title:"Informal du",text:"Use the verb stem: machen → Mach!; kommen → Komm! Some verbs have an e/ i vowel change: lesen → Lies!; nehmen → Nimm!"},
    {title:"Informal ihr",text:"Use the normal ihr verb form without the pronoun: Ihr wartet → Wartet bitte!"},
    {title:"Formal Sie",text:"Use the infinitive followed by Sie: Warten Sie bitte! This is common with strangers, customers and in formal situations."},
    {title:"Please makes requests polite",text:"Bitte can make a command friendlier: Öffne bitte das Fenster. / Öffnen Sie bitte das Fenster."}
  ],[
    {id:"i1",type:"choice",prompt:"A teacher speaks to one student informally: ___ bitte hier! (kommen)",options:["Komm","Kommt","Kommen Sie"],answer:"Komm",explanation:"The du imperative is usually the stem: Komm!" },
    {id:"i2",type:"choice",prompt:"A teacher speaks to the whole class: ___ eure Bücher! (öffnen)",options:["Öffne","Öffnet","Öffnen Sie"],answer:"Öffnet",explanation:"The ihr imperative uses the ihr form without ihr."},
    {id:"i3",type:"choice",prompt:"Speak politely to a customer: ___ Sie bitte Platz. (nehmen)",options:["Nimm","Nehmt","Nehmen"],answer:"Nehmen",explanation:"Formal imperative: infinitive + Sie."},
    {id:"i4",type:"choice",prompt:"Choose the du imperative of lesen.",options:["Lese!","Lies!","Lest!"],answer:"Lies!",explanation:"lesen changes e to ie in the du imperative: Lies!"},
    {id:"i5",type:"choice",prompt:"Choose the ihr imperative of warten.",options:["Warte!","Wartet!","Warten Sie!"],answer:"Wartet!",explanation:"The ihr form is wartet; remove the pronoun ihr."},
    {id:"i6",type:"text",prompt:"Make a polite request: ___ Sie bitte langsam! (sprechen)",answers:["Sprechen"],explanation:"Use the infinitive before formal Sie."},
    {id:"i7",type:"choice",prompt:"Which sentence is a formal request?",options:["Mach die Tür zu!","Macht die Tür zu!","Machen Sie bitte die Tür zu."],answer:"Machen Sie bitte die Tür zu.",explanation:"Infinitive + Sie is the formal imperative."}
  ],["Use the imperative for instructions, requests and commands.","du: usually the stem; ihr: the ihr form without ihr.","Formal Sie: infinitive + Sie. Add bitte to sound polite."],"Give a polite instruction to a visitor: ___ Sie bitte hier. (warten)"),
  "separable-verbs": makeLesson("separable-verbs","Ich stehe um sieben Uhr auf.","Separable verbs in the present tense",[
    ["Mira","Ich stehe jeden Morgen um sieben Uhr auf.","I get up at seven every morning."],
    ["Omar","Wann kaufst du ein?","When do you go shopping?"],
    ["Mira","Ich kaufe nach der Arbeit ein.","I go shopping after work."],
    ["Omar","Ich rufe dich später an.","I will call you later."]
  ],"Some German verbs have a prefix that separates from the main verb in a main clause. The conjugated verb stays in position two; the prefix moves to the end.",[
    ["aufstehen","to get up","Ich stehe früh auf."],["einkaufen","to shop","Sie kauft heute ein."],["anrufen","to call","Wir rufen dich an."],["fernsehen","to watch TV","Er sieht fern."],["mitkommen","to come along","Kommst du mit?"]
  ],[
    {title:"The prefix moves to the end",text:"In a normal main clause, conjugate the verb and place the prefix at the end: Ich stehe um sechs Uhr auf."},
    {title:"Conjugate the main verb",text:"The main part takes the normal present-tense ending: du rufst ... an; er kauft ... ein."},
    {title:"In questions and commands",text:"The prefix still goes to the end: Wann stehst du auf? Ruf mich bitte an!"},
    {title:"With a modal verb",text:"The infinitive stays together at the end: Ich muss morgen früh aufstehen."}
  ],[
    {id:"sv1",type:"choice",prompt:"Ich ___ um 6 Uhr ___. (aufstehen)",options:["stehe ... auf","aufstehe ... —","steht ... auf"],answer:"stehe ... auf",explanation:"The conjugated part is in position two; auf moves to the end."},
    {id:"sv2",type:"choice",prompt:"Wann ___ du ___? (einkaufen)",options:["einkaufst ... —","kaufst ... ein","kauft ... ein"],answer:"kaufst ... ein",explanation:"The du form is kaufst and the prefix ein goes to the end."},
    {id:"sv3",type:"choice",prompt:"Er ___ seine Mutter ___. (anrufen)",options:["ruft ... an","anruft ... —","rufen ... an"],answer:"ruft ... an",explanation:"The er form is ruft; an is placed at the end."},
    {id:"sv4",type:"choice",prompt:"Wir ___ am Abend ___. (fernsehen)",options:["sehen ... fern","fernsehen ... —","sieht ... fern"],answer:"sehen ... fern",explanation:"The verb is sehen and the prefix fern moves to the end."},
    {id:"sv5",type:"text",prompt:"Complete: Kommst du heute ___? (mitkommen)",answers:["mit"],explanation:"The separable prefix mit goes to the end."},
    {id:"sv6",type:"choice",prompt:"Choose the correct sentence.",options:["Ich muss früh aufstehen.","Ich muss aufstehen früh.","Ich aufstehe muss früh."],answer:"Ich muss früh aufstehen.",explanation:"After a modal verb, the separable verb remains an infinitive at the end."},
    {id:"sv7",type:"choice",prompt:"Make a question: ___ du morgen ___? (anrufen)",options:["Rufst ... an","Anrufst ... —","Ruft ... an"],answer:"Rufst ... an",explanation:"The conjugated verb begins the yes/no question and the prefix remains at the end."}
  ],["In a main clause, the conjugated verb is in position two.","The separable prefix moves to the end of the clause.","After a modal verb, the infinitive stays together at the end."],"Complete: Meine Eltern ___ am Wochenende ___. (einkaufen)"),
  "perfect-regular": makeLesson("perfect-regular","Ich habe Deutsch gelernt.","The perfect tense: regular verbs with haben",[
    ["Nina","Was hast du gestern gemacht?","What did you do yesterday?"],
    ["Leo","Ich habe Deutsch gelernt und Musik gehört.","I studied German and listened to music."],
    ["Nina","Hast du auch gekocht?","Did you cook too?"],
    ["Leo","Ja, ich habe eine Suppe gekocht.","Yes, I cooked a soup."]
  ],"The Perfekt is commonly used to talk about completed events in spoken German. It is formed with a present-tense form of haben or sein and a past participle. Most regular verbs use haben and the participle ge- + stem + -t.",[
    ["lernen","gelernt","Ich habe gelernt."],["machen","gemacht","Sie hat Sport gemacht."],["spielen","gespielt","Wir haben gespielt."],["kaufen","gekauft","Er hat Brot gekauft."],["arbeiten","gearbeitet","Du hast gearbeitet."]
  ],[
    {title:"Build the participle",text:"For many regular verbs: ge- + verb stem + -t. lernen → gelernt; machen → gemacht."},
    {title:"Use haben for most verbs",text:"Most verbs that take an object or describe an activity form the Perfekt with haben: Ich habe Musik gehört."},
    {title:"The auxiliary is conjugated",text:"Only haben changes for the subject: ich habe, du hast, er hat, wir haben, ihr habt, sie haben."},
    {title:"The participle goes to the end",text:"In a statement, the participle normally comes at the end: Wir haben gestern lange gearbeitet."}
  ],[
    {id:"pr1",type:"choice",prompt:"The participle of lernen is ...",options:["gelernen","gelernt","lernte"],answer:"gelernt",explanation:"Regular participle: ge- + lern + -t."},
    {id:"pr2",type:"choice",prompt:"Ich ___ gestern Fußball gespielt.",options:["habe","bin","hat"],answer:"habe",explanation:"Use habe with ich; spielen forms the Perfekt with haben."},
    {id:"pr3",type:"choice",prompt:"Sie hat eine Tasche ___. (kaufen)",options:["gekauft","gekaufen","gekaufte"],answer:"gekauft",explanation:"kaufen → gekauft."},
    {id:"pr4",type:"choice",prompt:"Wir haben lange ___. (arbeiten)",options:["gearbeitet","gear­beitet","gearbeiten"],answer:"gearbeitet",explanation:"arbeit- ends in -t, so an extra e is used before -t: gearbeitet."},
    {id:"pr5",type:"choice",prompt:"Choose the correct word order.",options:["Ich gelernt habe Deutsch.","Ich habe Deutsch gelernt.","Ich habe gelernt Deutsch."],answer:"Ich habe Deutsch gelernt.",explanation:"The participle goes to the end of the main clause."},
    {id:"pr6",type:"text",prompt:"Complete: Du ___ gestern viel gelernt. (haben)",answers:["hast"],explanation:"The du form of haben is hast."},
    {id:"pr7",type:"choice",prompt:"Which sentence is correct?",options:["Er hat Musik gehört.","Er haben Musik gehört.","Er ist Musik gehört."],answer:"Er hat Musik gehört.",explanation:"Use hat with er and haben with hören."}
  ],["The Perfekt describes completed events and is common in spoken German.","Most regular participles are formed with ge- + stem + -t.","The auxiliary is conjugated and the participle goes to the end."],"Complete: Gestern ___ ich meine Hausaufgaben ___. (machen)"),
  "perfect-irregular": makeLesson("perfect-irregular","Wir haben Pommes frites gegessen.","The perfect tense: irregular verbs with haben",[
    ["Paul","Was hast du am Wochenende gegessen?","What did you eat at the weekend?"],
    ["Sara","Ich habe Pizza gegessen und einen Film gesehen.","I ate pizza and watched a film."],
    ["Paul","Hast du das neue Café gefunden?","Did you find the new café?"],
    ["Sara","Ja, wir haben dort Kaffee getrunken.","Yes, we drank coffee there."]
  ],"Many common verbs have an irregular past participle. These forms often change the stem vowel and must be learned with the infinitive. The auxiliary is still haben for the verbs in this lesson.",[
    ["essen","gegessen","Ich habe gegessen."],["trinken","getrunken","Wir haben Wasser getrunken."],["sehen","gesehen","Sie hat den Film gesehen."],["finden","gefunden","Er hat den Schlüssel gefunden."],["schreiben","geschrieben","Ich habe eine E-Mail geschrieben."],["nehmen","genommen","Du hast den Bus genommen."]
  ],[
    {title:"Learn three forms together",text:"Memorise the infinitive, simple past and participle as a set when you learn a new irregular verb."},
    {title:"The participle may change its vowel",text:"essen → gegessen; trinken → getrunken; schreiben → geschrieben. The ending is often -en."},
    {title:"Use the correct auxiliary",text:"The verbs in this lesson form the Perfekt with haben: ich habe gegessen, sie hat getrunken."},
    {title:"Keep the participle at the end",text:"The word order is the same as with regular participles: Wir haben im Restaurant gegessen."}
  ],[
    {id:"pi1",type:"choice",prompt:"The participle of essen is ...",options:["geesst","gegessen","geesstet"],answer:"gegessen",explanation:"essen has the irregular participle gegessen."},
    {id:"pi2",type:"choice",prompt:"Wir haben Wasser ___. (trinken)",options:["getrinkt","getrunken","getrunkt"],answer:"getrunken",explanation:"The irregular participle is getrunken."},
    {id:"pi3",type:"choice",prompt:"Sie hat den Film ___. (sehen)",options:["gesehen","gesieht","geseht"],answer:"gesehen",explanation:"sehen → gesehen."},
    {id:"pi4",type:"choice",prompt:"Er hat den Schlüssel ___. (finden)",options:["gefindet","gefunden","gefinden"],answer:"gefunden",explanation:"finden → gefunden."},
    {id:"pi5",type:"choice",prompt:"Ich habe eine Nachricht ___. (schreiben)",options:["geschreibt","geschrieben","geschreibtet"],answer:"geschrieben",explanation:"schreiben → geschrieben."},
    {id:"pi6",type:"text",prompt:"Complete: Du hast den Zug ___. (nehmen)",answers:["genommen"],explanation:"nehmen → genommen."},
    {id:"pi7",type:"choice",prompt:"Choose the correct sentence.",options:["Wir haben Pizza gegessen.","Wir sind Pizza gegessen.","Wir haben gegesst Pizza."],answer:"Wir haben Pizza gegessen.",explanation:"Use haben and put the participle at the end."}
  ],["Many common verbs have irregular participles that must be memorised.","The verbs in this lesson use haben in the Perfekt.","The participle normally appears at the end of the main clause."],"Complete: Am Sonntag haben wir Kaffee ___ und Kuchen ___. (trinken, essen)"),
  "perfect-sein": makeLesson("perfect-sein","Wir sind Fahrrad gefahren.","The perfect tense: verbs with sein",[
    ["Jonas","Wie bist du gestern zur Arbeit gekommen?","How did you get to work yesterday?"],
    ["Mira","Ich bin mit dem Fahrrad gefahren.","I travelled by bicycle."],
    ["Jonas","Und wann bist du losgefahren?","And when did you set off?"],
    ["Mira","Ich bin um acht Uhr losgefahren.","I set off at eight."]
  ],"Some verbs form the Perfekt with sein instead of haben. This is common with verbs that describe movement from one place to another or a change of state. The participle still goes to the end.",[
    ["fahren","ist gefahren","Wir sind nach Bonn gefahren."],["gehen","ist gegangen","Er ist nach Hause gegangen."],["kommen","ist gekommen","Sie ist spät gekommen."],["fliegen","ist geflogen","Ich bin nach Wien geflogen."],["aufstehen","ist aufgestanden","Du bist früh aufgestanden."],["bleiben","ist geblieben","Wir sind zu Hause geblieben."]
  ],[
    {title:"Movement from A to B",text:"Many verbs describing a change of location use sein: gehen, fahren, kommen and fliegen."},
    {title:"Change of state",text:"Some verbs describe a change rather than travel: aufstehen and einschlafen use sein."},
    {title:"Not every movement verb uses sein",text:"The choice depends on the verb and its meaning. For example, tanzen normally uses haben: Ich habe getanzt."},
    {title:"Conjugate sein",text:"Use bin, bist, ist, sind, seid, sind. The participle goes to the end: Sie ist nach Hause gegangen."}
  ],[
    {id:"ps1",type:"choice",prompt:"Ich ___ nach Hause gegangen.",options:["habe","bin","hat"],answer:"bin",explanation:"gehen describes movement and forms the Perfekt with sein."},
    {id:"ps2",type:"choice",prompt:"Wir ___ nach Hamburg gefahren.",options:["haben","sind","seid"],answer:"sind",explanation:"The wir form of sein is sind."},
    {id:"ps3",type:"choice",prompt:"Er ist spät ___. (kommen)",options:["gekommt","gekommen","gekommtet"],answer:"gekommen",explanation:"kommen → gekommen."},
    {id:"ps4",type:"choice",prompt:"Du ___ um sechs Uhr aufgestanden.",options:["bist","hast","ist"],answer:"bist",explanation:"The du form of sein is bist."},
    {id:"ps5",type:"choice",prompt:"Choose the correct sentence.",options:["Sie hat nach Berlin geflogen.","Sie ist nach Berlin geflogen.","Sie sind nach Berlin geflogen."],answer:"Sie ist nach Berlin geflogen.",explanation:"fliegen uses sein; sie (she) takes ist."},
    {id:"ps6",type:"text",prompt:"Complete: Ihr ___ gestern spät gekommen.",answers:["seid"],explanation:"The ihr form of sein is seid."},
    {id:"ps7",type:"choice",prompt:"Which verb normally uses haben?",options:["gehen","bleiben","tanzen"],answer:"tanzen",explanation:"tanzen normally forms the Perfekt with haben: Ich habe getanzt."}
  ],["Many verbs of movement and change of state use sein.","Learn the auxiliary together with each verb's participle.","Conjugate sein correctly and place the participle at the end."],"Complete: Am Samstag ___ wir nach Potsdam ___ . (fahren)"),
  "modal-koennen": makeLesson("modal-koennen","Ihr könnt unsere Parkplätze benutzen.","The modal verb können",[
    ["Mia","Kannst du gut schwimmen?","Can you swim well?"],
    ["Noah","Ja, ich kann schwimmen, aber ich kann nicht tauchen.","Yes, I can swim, but I cannot dive."],
    ["Mia","Könnt ihr morgen mitkommen?","Can you all come along tomorrow?"],
    ["Noah","Ja, wir können kommen.","Yes, we can come."]
  ],"Können expresses ability, possibility or permission in everyday contexts. It is a modal verb: it is conjugated, while the second verb stays in the infinitive at the end.",[
    ["ich kann","I can","Ich kann kochen."],["du kannst","you can","Du kannst gut singen."],["er/sie/es kann","he/she/it can","Er kann fahren."],["wir können","we can","Wir können helfen."],["ihr könnt","you (plural) can","Ihr könnt bleiben."],["sie/Sie können","they / formal you can","Sie können anfangen."]
  ],[
    {title:"The infinitive goes to the end",text:"Ich kann heute kommen. The modal verb is conjugated in position two; kommen stays in the infinitive at the end."},
    {title:"The singular forms are irregular",text:"Notice kann, kannst, kann. The vowel changes and the first and third person singular have no ending."},
    {title:"Questions",text:"For a yes/no question, put können first: Kannst du mir helfen? The infinitive remains at the end."},
    {title:"Negation",text:"Place nicht before the infinitive or the part being negated: Ich kann heute nicht kommen."}
  ],[
    {id:"mk1",type:"choice",prompt:"Ich ___ ein bisschen Deutsch sprechen.",options:["kann","kannst","könnt"],answer:"kann",explanation:"The ich form is kann."},
    {id:"mk2",type:"choice",prompt:"Du ___ sehr gut kochen.",options:["können","kannst","könnt"],answer:"kannst",explanation:"The du form is kannst."},
    {id:"mk3",type:"choice",prompt:"Wir ___ dir helfen.",options:["könnt","kann","können"],answer:"können",explanation:"The wir form is können."},
    {id:"mk4",type:"choice",prompt:"Ihr ___ hier parken.",options:["könnt","kannst","können"],answer:"könnt",explanation:"The ihr form is könnt."},
    {id:"mk5",type:"choice",prompt:"Choose the correct word order.",options:["Ich kann Deutsch sprechen.","Ich kann sprechen Deutsch.","Ich sprechen kann Deutsch."],answer:"Ich kann Deutsch sprechen.",explanation:"The infinitive sprechen goes to the end."},
    {id:"mk6",type:"text",prompt:"Make a question: ___ du mir helfen? (können)",answers:["Kannst"],explanation:"A yes/no question starts with the conjugated modal verb."},
    {id:"mk7",type:"choice",prompt:"Choose the correct negative sentence.",options:["Ich nicht kann kommen.","Ich kann heute nicht kommen.","Ich kann nicht heute kommen."],answer:"Ich kann heute nicht kommen.",explanation:"The modal verb is in position two; the infinitive stays at the end."}
  ],["Können expresses ability or possibility.","Conjugate können and put the second verb in the infinitive at the end.","The forms kann, kannst and kann are irregular."],"Complete: Meine Freunde ___ heute leider nicht ___ . (können, kommen)"),
  "modal-muessen": makeLesson("modal-muessen","Muss ich mehr arbeiten?","The modal verb müssen",[
    ["Sara","Muss ich heute lange arbeiten?","Do I have to work for a long time today?"],
    ["Manager","Nein, du musst nur den Bericht schreiben.","No, you only have to write the report."],
    ["Sara","Müssen wir auch an der Besprechung teilnehmen?","Do we also have to attend the meeting?"],
    ["Manager","Ja, ihr müsst um zehn Uhr da sein.","Yes, you have to be there at ten."]
  ],"Müssen expresses necessity or obligation: something is necessary or someone has to do it. It follows the modal-verb sentence pattern.",[
    ["ich muss","I must / have to","Ich muss lernen."],["du musst","you must","Du musst gehen."],["er/sie/es muss","he/she/it must","Sie muss arbeiten."],["wir müssen","we must","Wir müssen warten."],["ihr müsst","you (plural) must","Ihr müsst zuhören."],["sie/Sie müssen","they / formal you must","Sie müssen bezahlen."]
  ],[
    {title:"The infinitive goes to the end",text:"Ich muss heute arbeiten. Müssen is conjugated; arbeiten stays in the infinitive at the end."},
    {title:"The singular forms",text:"The forms are muss, musst, muss. The vowel changes from ü to u in the singular."},
    {title:"Müssen and nicht",text:"Nicht müssen means that something is not necessary: Du musst heute nicht arbeiten. This is different from nicht dürfen (must not)."},
    {title:"Ask about obligations",text:"Put the modal verb first in a yes/no question: Muss ich das heute machen?"}
  ],[
    {id:"mm1",type:"choice",prompt:"Ich ___ morgen früh aufstehen.",options:["muss","musst","müssen"],answer:"muss",explanation:"The ich form is muss."},
    {id:"mm2",type:"choice",prompt:"Du ___ deine Hausaufgaben machen.",options:["müsst","musst","muss"],answer:"musst",explanation:"The du form is musst."},
    {id:"mm3",type:"choice",prompt:"Wir ___ heute einkaufen.",options:["müssen","müsst","muss"],answer:"müssen",explanation:"The wir form is müssen."},
    {id:"mm4",type:"choice",prompt:"Ihr ___ jetzt leise sein.",options:["muss","müssen","müsst"],answer:"müsst",explanation:"The ihr form is müsst."},
    {id:"mm5",type:"choice",prompt:"Choose the correct sentence.",options:["Sie muss heute arbeiten.","Sie müssen heute arbeiten. (she)","Sie muss arbeiten heute."],answer:"Sie muss heute arbeiten.",explanation:"For she, use muss; the infinitive is at the end."},
    {id:"mm6",type:"text",prompt:"Complete the question: ___ ich hier warten? (müssen)",answers:["Muss"],explanation:"A yes/no question begins with the conjugated modal verb."},
    {id:"mm7",type:"choice",prompt:"Which sentence means 'You don't have to come today'?",options:["Du darfst heute nicht kommen.","Du musst heute nicht kommen.","Du sollst heute nicht kommen."],answer:"Du musst heute nicht kommen.",explanation:"Nicht müssen means there is no obligation."}
  ],["Müssen expresses necessity or obligation.","The infinitive follows at the end of the clause.","Nicht müssen means something is not necessary; it does not mean forbidden."],"Complete: Wir ___ morgen früh ___ . (müssen, arbeiten)"),
  "modal-wollen-moechten": makeLesson("modal-wollen-moechten","Was willst du werden?","The modal verbs wollen and möchten",[
    ["Lea","Was willst du später werden?","What do you want to become later?"],
    ["Amir","Ich will Arzt werden. Und was möchtest du machen?","I want to become a doctor. And what would you like to do?"],
    ["Lea","Ich möchte in Deutschland studieren.","I would like to study in Germany."],
    ["Amir","Wir wollen unsere Ziele erreichen!","We want to achieve our goals!"]
  ],"Wollen expresses a strong intention or wish. Möchten is a polite form used to express what someone would like. Both are followed by an infinitive at the end when there is a second verb.",[
    ["ich will / möchte","I want / would like","Ich will lernen. / Ich möchte lernen."],["du willst / möchtest","you want / would like","Was willst du? / Was möchtest du?"],["er/sie/es will / möchte","he/she/it wants / would like","Sie will reisen."],["wir wollen / möchten","we want / would like","Wir möchten zahlen."],["ihr wollt / möchtet","you (plural) want / would like","Wollt ihr kommen?"],["sie/Sie wollen / möchten","they / formal you want / would like","Sie möchten bestellen."]
  ],[
    {title:"Wollen is direct",text:"Wollen expresses a clear intention: Ich will heute lernen. It can sound strong when making a request."},
    {title:"Möchten is more polite",text:"Möchten is often used when ordering or asking politely: Ich möchte einen Tee, bitte."},
    {title:"Both use an infinitive at the end",text:"Ich will Deutsch lernen. / Ich möchte Deutsch lernen. The second verb stays in the infinitive."},
    {title:"Möchten is a special form",text:"Möchten is related to mögen, but at A1 it is useful to learn its forms as shown in the table."}
  ],[
    {id:"wm1",type:"choice",prompt:"Ich ___ Ärztin werden.",options:["will","willst","wollt"],answer:"will",explanation:"The ich form of wollen is will."},
    {id:"wm2",type:"choice",prompt:"Was ___ du heute machen?",options:["wollen","willst","wollt"],answer:"willst",explanation:"The du form is willst."},
    {id:"wm3",type:"choice",prompt:"Wir ___ einen Kaffee bestellen. (polite)",options:["möchten","möchte","möchtet"],answer:"möchten",explanation:"The wir form is möchten."},
    {id:"wm4",type:"choice",prompt:"Ihr ___ heute ins Kino gehen.",options:["will","wollen","wollt"],answer:"wollt",explanation:"The ihr form is wollt."},
    {id:"wm5",type:"choice",prompt:"Which is the more polite request?",options:["Ich will einen Kaffee.","Ich möchte einen Kaffee, bitte.","Ich wollt einen Kaffee."],answer:"Ich möchte einen Kaffee, bitte.",explanation:"Möchten is the polite form for wishes and requests."},
    {id:"wm6",type:"text",prompt:"Complete: Er ___ in Berlin studieren. (wollen)",answers:["will"],explanation:"The er/sie/es form of wollen is will."},
    {id:"wm7",type:"choice",prompt:"Choose the correct word order.",options:["Ich möchte bezahlen jetzt.","Ich möchte jetzt bezahlen.","Ich bezahlen möchte jetzt."],answer:"Ich möchte jetzt bezahlen.",explanation:"The infinitive bezahlen goes at the end."}
  ],["Wollen expresses intention; möchten is more polite.","Both modal verbs are conjugated and send the infinitive to the end.","Use möchten for polite wishes and orders."],"Complete politely: Wir ___ zwei Wasser ___ . (möchten, bestellen)"),
  "modal-duerfen": makeLesson("modal-duerfen","Wir dürfen viel sprechen.","The modal verb dürfen",[
    ["Teacher","Dürfen wir heute in Gruppen arbeiten?","May we work in groups today?"],
    ["Teacher","Ja, ihr dürft zusammenarbeiten.","Yes, you may work together."],
    ["Mia","Dürfen wir Wörterbücher benutzen?","May we use dictionaries?"],
    ["Teacher","Ja, aber ihr dürft keine Handys benutzen.","Yes, but you are not allowed to use mobile phones."]
  ],"Dürfen expresses permission. With nicht, it expresses prohibition: dürfen nicht means that something is not allowed. The second verb remains an infinitive at the end.",[
    ["ich darf","I may / am allowed","Ich darf gehen."],["du darfst","you may","Du darfst hier sitzen."],["er/sie/es darf","he/she/it may","Er darf spielen."],["wir dürfen","we may","Wir dürfen fragen."],["ihr dürft","you (plural) may","Ihr dürft bleiben."],["sie/Sie dürfen","they / formal you may","Sie dürfen eintreten."]
  ],[
    {title:"Permission",text:"Dürfen asks whether something is allowed: Darf ich hier sitzen? Ja, du darfst."},
    {title:"Prohibition",text:"Nicht dürfen means something is forbidden: Du darfst hier nicht rauchen. It is stronger than nicht müssen."},
    {title:"Word order",text:"The conjugated form of dürfen is in position two; the infinitive goes to the end: Wir dürfen heute länger bleiben."},
    {title:"Compare the meanings",text:"Du musst nicht gehen = you do not have to go. Du darfst nicht gehen = you are not allowed to go."}
  ],[
    {id:"md1",type:"choice",prompt:"___ ich hier parken? (dürfen)",options:["Darf","Darfst","Dürft"],answer:"Darf",explanation:"The ich form is darf."},
    {id:"md2",type:"choice",prompt:"Du ___ heute länger bleiben.",options:["dürfen","darfst","dürft"],answer:"darfst",explanation:"The du form is darfst."},
    {id:"md3",type:"choice",prompt:"Wir ___ hier Fotos machen.",options:["dürft","darf","dürfen"],answer:"dürfen",explanation:"The wir form is dürfen."},
    {id:"md4",type:"choice",prompt:"Ihr ___ im Unterricht Deutsch sprechen.",options:["dürft","darfst","dürfen"],answer:"dürft",explanation:"The ihr form is dürft."},
    {id:"md5",type:"choice",prompt:"What does 'Du darfst hier nicht rauchen' mean?",options:["You don't have to smoke here.","You are not allowed to smoke here.","You may smoke here."],answer:"You are not allowed to smoke here.",explanation:"Nicht dürfen expresses prohibition."},
    {id:"md6",type:"text",prompt:"Complete: Frau Koch, ___ Sie hereinkommen? (dürfen)",answers:["dürfen"],explanation:"Formal Sie uses dürfen."},
    {id:"md7",type:"choice",prompt:"Which sentence means 'I don't have to work today'?",options:["Ich darf heute nicht arbeiten.","Ich muss heute nicht arbeiten.","Ich soll heute nicht arbeiten."],answer:"Ich muss heute nicht arbeiten.",explanation:"Nicht müssen expresses absence of obligation."}
  ],["Dürfen expresses permission.","Nicht dürfen means that something is forbidden.","Do not confuse nicht dürfen with nicht müssen."],"Complete: Kinder, ihr ___ hier spielen, aber ihr ___ nicht laut sein. (dürfen)"),
  "modal-sollen": makeLesson("modal-sollen","Was soll ich denn tun?","The modal verb sollen",[
    ["Mira","Ich bin krank. Was soll ich tun?","I am ill. What should I do?"],
    ["Friend","Du sollst dich ausruhen und viel Wasser trinken.","You should rest and drink plenty of water."],
    ["Mira","Soll ich auch zum Arzt gehen?","Should I also go to the doctor?"],
    ["Friend","Ja, das solltest du machen.","Yes, you should do that."]
  ],"Sollen is used for advice, recommendations, instructions or something that another person expects you to do. It is also common in questions asking what one should do.",[
    ["ich soll","I should","Ich soll mehr schlafen."],["du sollst","you should","Du sollst lernen."],["er/sie/es soll","he/she/it should","Sie soll anrufen."],["wir sollen","we should","Wir sollen warten."],["ihr sollt","you (plural) should","Ihr sollt zuhören."],["sie/Sie sollen","they / formal you should","Sie sollen hier unterschreiben."]
  ],[
    {title:"Advice and recommendations",text:"Use sollen to say what someone should do: Du sollst mehr Wasser trinken."},
    {title:"Instructions from another person",text:"Sollen can report an instruction or expectation: Der Chef sagt, ich soll früher kommen."},
    {title:"Question with sollen",text:"Was soll ich machen? asks for advice or instructions. The infinitive goes to the end."},
    {title:"Do not confuse sollen and müssen",text:"Müssen expresses necessity or obligation. Sollen often expresses advice or an instruction coming from another person."}
  ],[
    {id:"ms1",type:"choice",prompt:"Du ___ mehr Wasser trinken.",options:["sollst","sollt","sollen"],answer:"sollst",explanation:"The du form is sollst."},
    {id:"ms2",type:"choice",prompt:"Ich ___ heute meine Mutter anrufen.",options:["soll","sollst","sollt"],answer:"soll",explanation:"The ich form is soll."},
    {id:"ms3",type:"choice",prompt:"Wir ___ pünktlich sein.",options:["sollt","sollen","soll"],answer:"sollen",explanation:"The wir form is sollen."},
    {id:"ms4",type:"choice",prompt:"Ihr ___ eure Hausaufgaben machen.",options:["soll","sollen","sollt"],answer:"sollt",explanation:"The ihr form is sollt."},
    {id:"ms5",type:"choice",prompt:"Choose the correct word order.",options:["Du sollst zum Arzt gehen.","Du sollst gehen zum Arzt.","Du gehen sollst zum Arzt."],answer:"Du sollst zum Arzt gehen.",explanation:"The infinitive gehen is at the end."},
    {id:"ms6",type:"text",prompt:"Complete: Was ___ ich jetzt machen? (sollen)",answers:["soll"],explanation:"The ich form is soll."},
    {id:"ms7",type:"choice",prompt:"Which sentence gives advice?",options:["Du musst jetzt sofort gehen.","Du sollst dich etwas ausruhen.","Du darfst hier nicht sitzen."],answer:"Du sollst dich etwas ausruhen.",explanation:"Sollen is commonly used to give advice or recommendations."}
  ],["Sollen expresses advice, recommendations or instructions.","Conjugate sollen and place the infinitive at the end.","Müssen expresses necessity; sollen often refers to advice or an outside instruction."],"Give advice: Du ___ heute früher ins Bett ___ . (sollen, gehen)")
};

export const getLesson = id => lessons[id] || null;
