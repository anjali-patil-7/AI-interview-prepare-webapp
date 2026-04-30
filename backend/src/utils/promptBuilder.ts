export const buildPrompt = (jobTitle: string, description: string): string => {
  return `You are an expert technical interviewer with 15+ years of experience.

Generate exactly 10 high-quality interview questions and answers for a candidate.

Job Role: ${jobTitle}
Tech Stack/Description: ${description}

REQUIREMENTS:
1. Questions should be real-world and practical
2. Mix of conceptual, coding, and scenario-based questions
3. Answers should be detailed and educational
4. Content suitable for beginner to intermediate level
5. Format as numbered list with clear Q&A separation

FORMAT YOUR RESPONSE EXACTLY AS:

Q1: [Question here]
A1: [Answer here]

Q2: [Question here]
A2: [Answer here]

(Continue for all 10 questions)

IMPORTANT: Return ONLY the Q&A format. No additional text, no markdown formatting.`;
};