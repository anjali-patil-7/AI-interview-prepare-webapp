import type { QAItem } from "../../../types/interview.types";

export const parseQAContent = (content: string): QAItem[] => {
  if (!content) return [];

  const items: QAItem[] = [];
  const lines = content.split("\n");

  let currentQuestion = "";
  let currentAnswer = "";
  let isParsingAnswer = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Matches "Q1:", "Q 1:", "Question 1:", etc.
    if (/^Q(?:uestion)?\s*\d*\s*:/i.test(line)) {
      // If we already have a question and answer, save it
      if (currentQuestion) {
        items.push({
          question: currentQuestion.replace(/^Q(?:uestion)?\s*\d*\s*:/i, "").trim(),
          answer: currentAnswer.trim(),
        });
      }
      currentQuestion = line;
      currentAnswer = "";
      isParsingAnswer = false;
    }
    // Matches "A1:", "A 1:", "Answer 1:", etc.
    else if (/^A(?:nswer)?\s*\d*\s*:/i.test(line)) {
      isParsingAnswer = true;
      currentAnswer = line.replace(/^A(?:nswer)?\s*\d*\s*:/i, "").trim();
    } 
    // Continuation of a question or answer
    else {
      if (isParsingAnswer) {
        currentAnswer += "\n" + line;
      } else if (currentQuestion) {
        currentQuestion += " " + line;
      }
    }
  }

  // Push the last item
  if (currentQuestion) {
    items.push({
      question: currentQuestion.replace(/^Q(?:uestion)?\s*\d*\s*:/i, "").trim(),
      answer: currentAnswer.trim(),
    });
  }

  return items;
};
