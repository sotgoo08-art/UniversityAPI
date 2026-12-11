async function askAI(aiClient, question) {
  if (!question || !question.trim()) {
    throw new Error("Асуулт хоосон байна");
  }
  return aiClient.answer(question);
}

module.exports = { askAI };
