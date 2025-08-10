export const quizSchemaHint = `
You MUST return ONLY valid JSON. Do not add backticks, do not add code fences, and do not add a \"json\" label. No explanations. No markdown. Just the JSON value.
The JSON must match exactly this structure:
{
  "topic": string,
  "questions": Array<{
    "id": string,
    "prompt": string,
    "choices": Array<{ "id": string, "text": string }>,
    "correctChoiceId": string,
    "explanation"?: string
  }>
}
`;

export const makeQuizPrompt = (topic: string) => `
Create a 10-question beginner-friendly multiple-choice quiz about: "${topic}".
- Each question should be short and clear, aligned with a tiny-cat themed explanation previously given to the user.
- Each question must have exactly 4 choices.
- Provide exactly 1 correct answer per question via "correctChoiceId".
- Include a short, friendly explanation for each.
${quizSchemaHint}
`;


