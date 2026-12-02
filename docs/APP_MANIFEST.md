# German Grammar Academy — Application Manifest

**Status:** Project definition / Phase 0  
**First release:** A1  
**Planned learning levels:** A1, A2, B1  
**Repository:** https://github.com/mahmoodseraji/German-Grammar-Academy

## 1. Product vision

German Grammar Academy is a structured, self-study application that teaches German grammar progressively from A1 through B1. It should make grammar understandable through clear explanations, visual patterns, practical examples, and varied exercises—not merely present a collection of rules or quizzes.

The application will be designed for all three levels from the beginning. A1 is the only level populated and released in the first development phase. A2 and B1 will be visible in the product structure but clearly marked as coming later until their content is ready and validated.

## 2. Learning principles

1. **Understand before memorising:** introduce a grammar point with a short, natural context and explain the pattern.
2. **Show the structure:** use readable tables, sentence patterns, highlighting, and contrastive examples.
3. **Practise immediately:** every lesson includes exercises that test the specific rule just explained.
4. **Give useful feedback:** explain why an answer is correct or incorrect; do not show only a score.
5. **Progress from simple to complex:** introduce one concept at a time and reuse earlier concepts in later practice.
6. **Keep the language accessible:** explanations should be clear for independent learners. English explanations may be used where they make a grammar concept easier to understand; German examples remain central.
7. **Use original learning content:** textbooks may guide topic coverage and progression, but lesson explanations, examples, and exercises written for the app must be original rather than copied from copyrighted books.

## 3. Audience and learning scope

- Learners studying German independently.
- Initial content: CEFR A1.
- Planned expansion: A2 and B1.
- Primary interface language: English for explanations, with German for examples and exercises.
- Responsive layout for desktop, tablet, and mobile.
- The first release should work without requiring an account.

## 4. Levels and content architecture

The level structure must be data-driven rather than hard-coded into individual screens.

| Level | Initial state | Content target |
|---|---|---|
| A1 | Active | First complete learning path; based on the A1 grammar syllabus |
| A2 | Coming soon | Added after A1 is tested and approved |
| B1 | Coming soon | Added after A1 is tested and approved |

Each level contains units. Each unit contains ordered lessons. Each lesson contains:
- learning objectives;
- a short contextual introduction;
- grammar explanation and patterns;
- example sentences;
- a structured grammar table where relevant;
- practice activities;
- answer feedback and a completion state.

### A1 curriculum baseline

The supplied *Grammatik leicht A1* book describes six units and 46 grammar topics. Its lesson pattern—“Discover it” followed by “Practice it”—is a useful pedagogical reference.

The A1 content map will preserve the broad progression of the source syllabus while using newly written explanations, examples, and exercises. Topic sequencing and coverage must be checked against the supplied A1 book before the A1 curriculum is declared complete.

The six broad content groups are:
1. Verbs and verb forms
2. Nouns, gender, number, and cases
3. Pronouns
4. Articles and adjectives
5. Prepositions
6. Sentence structure

The exact lesson list and learning objectives will live in structured curriculum data and be reviewed before implementation of the full lesson set.

## 5. Main application interface

The information architecture must anticipate A1, A2, and B1 even while only A1 is active.

### 5.1 Dashboard
- Welcome and concise learning summary.
- Continue-learning action linking to the next unfinished lesson.
- Level selector for A1, A2, and B1.
- A1 progress overview: completed lessons, current unit, and overall progress.
- Clear indication that A2 and B1 are planned, not yet available.

### 5.2 Level overview
- Level title and short description.
- Units displayed in learning order.
- Unit completion/progress indicators.
- Lessons grouped under their unit.
- Locked/unavailable state for levels not yet released.

### 5.3 Unit overview
- Unit title and learning goals.
- Ordered lesson list.
- Completion status for each lesson.
- A clear way to resume the next lesson.

### 5.4 Lesson view
Use a consistent lesson flow:
1. **Discover:** context, examples, and the grammar pattern.
2. **Understand:** concise explanation, tables, comparisons, and common mistakes.
3. **Practice:** exercises focused on the lesson objective.
4. **Review:** result, explanations, and a retry option.

The lesson interface should avoid overwhelming learners with long walls of text. Use progressive disclosure and readable examples.

### 5.5 Progress
- Overall A1 progress.
- Progress by unit and lesson.
- Completed and in-progress lessons.
- Exercise accuracy and attempts where useful.
- Progress must be saved locally in the first release.

### 5.6 Settings
- Interface preferences where needed.
- Reset learning progress with an explicit confirmation.
- Data export/import should be considered before progress data becomes extensive.

## 6. Exercise system

Exercise types should be reusable components driven by lesson data. Initial supported types:

- Multiple choice
- Fill in the blank
- Select the correct grammatical form
- Match items or sentence parts
- Arrange words into a correct sentence
- Correct an error
- Rewrite or transform a sentence
- Short typed answer with exact or controlled answer validation

Every exercise should define its prompt, answer data, accepted variants where applicable, explanation, and the grammar objective it tests.

Do not force every exercise into multiple choice. Choose the exercise type that best tests the target skill.

## 7. Progress and data persistence

For the first release:
- Store lesson completion and exercise progress locally in the browser.
- Keep content separate from learner progress.
- Use stable IDs for levels, units, lessons, and exercises.
- Avoid storing progress by array position or display title.
- Design a versioned progress format so future schema changes can be migrated safely.
- Do not require a backend or user account for the initial A1 release.

A later synchronisation/account system is out of scope until the local learning experience is validated.

## 8. Technical direction

The implementation should be a responsive, installable-friendly web application (PWA-ready), with:
- reusable UI components;
- a content-driven curriculum;
- a reusable exercise engine;
- a separate progress/persistence layer;
- accessible controls and keyboard support;
- clear separation between content, application logic, and presentation.

The exact framework and build tooling should be confirmed during the technical foundation step after inspecting the repository setup. Do not introduce unnecessary backend services or dependencies.

## 9. Quality requirements

- Correct German grammar and natural example sentences.
- Consistent terminology across all lessons.
- Clear explanations suitable for self-study.
- Mobile and desktop usability.
- Accessible colour contrast, focus states, and semantic controls.
- No progress loss on refresh or normal browser restart.
- Correct progress calculations and stable lesson navigation.
- Automated tests for progress logic, exercise checking, and content validation.
- A production build must pass before a milestone is considered complete.

## 10. Development phases

### Phase 0 — Manifest and project foundation
- Establish this manifest.
- Define the technical architecture and repository structure.
- Create the application shell and shared design system.
- Confirm the A1 curriculum map and content schema.

### Phase 1 — A1 application shell
- Dashboard and level selector.
- A1 unit and lesson navigation.
- Lesson presentation flow.
- Responsive navigation and basic settings.

### Phase 2 — A1 learning engine
- Reusable exercise types.
- Answer checking and explanatory feedback.
- Lesson completion and retry behaviour.

### Phase 3 — A1 progress
- Local persistence.
- Dashboard and unit progress.
- Refresh/restart persistence tests.
- Export/import design review.

### Phase 4 — A1 content and validation
- Populate the complete A1 curriculum.
- Review grammar accuracy and language quality.
- Test every lesson and exercise.
- Conduct desktop and mobile testing.
- Release A1 only after the user approves the learning experience.

### Phase 5 — A2 and B1 expansion
- Add A2 and B1 content using the same data model and lesson engine.
- Do not redesign the application architecture merely to add a level.

## 11. Acceptance criteria for the first A1 release

A1 is ready for user testing when:
- all six units and the agreed A1 lesson list are represented;
- lessons follow a consistent Discover / Understand / Practice / Review flow;
- exercise answers are checked correctly and feedback is meaningful;
- users can move between units and lessons without losing their place;
- progress persists after refresh and browser restart;
- dashboard and unit progress match the underlying lesson records;
- the app is usable on desktop and mobile;
- automated tests and production build pass;
- A2 and B1 are represented in the interface but are not falsely presented as completed content.

## 12. Out of scope for the first release

- A2 and B1 lesson content.
- AI tutor or generated explanations.
- Accounts, cloud sync, and multi-device progress.
- Social features, leaderboards, and gamification systems.
- A vocabulary flashcard system; this is a grammar-focused application.

## 13. Source and content note

The supplied *Grammatik leicht A1*, *Grammatik leicht A2*, and *Grammatik leicht B1* files are curriculum references for topic coverage and progression. They are not to be reproduced page-for-page. The app's instructional text, examples, and exercises should be independently authored and checked for correctness.
