// Pure lesson helpers: kept independent of the UI for reliable automated testing.
export function checkAnswer(question, value) {
  const actual = String(value ?? "").trim();
  const accepted = question.type === "text" ? (question.answers || []) : [question.answer];
  const correct = accepted.some(answer => actual.localeCompare(String(answer), undefined, { sensitivity: "accent" }) === 0);
  return { correct, explanation: question.explanation };
}

export function getLessonStats(questions, answers) {
  const results = questions.map(question => checkAnswer(question, answers[question.id] ?? ""));
  const correct = results.filter(result => result.correct).length;
  return { total: questions.length, correct, percentage: questions.length ? Math.round(correct / questions.length * 100) : 0, results };
}
