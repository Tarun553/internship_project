import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});
// 🔹 Helper to safely parse AI JSON output
function safeJsonParse(rawContent) {
  try {
    // Remove ```json, ``` and extra whitespace
    const cleaned = rawContent.replace(/```json|```/g, "").trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("❌ JSON Parse Error:", err, "\nRaw content:", rawContent);
    return null;
  }
}

// -------------------------------
// Generate Interview Questions
// -------------------------------
export async function generateQuestions(resumeText) {
  const prompt = `
You are an AI interviewer. Based on this resume:

"${resumeText}"

Generate 10 technical interview questions and return only JSON in this format:
{
  "questions": [
    { "id": 1, "question": "What is closure in JavaScript?" },
    { "id": 2, "question": "Explain REST API design principles." }
  ]
}
`;

  try {
    const response = await openai.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [
        { role: "system", content: "You are an expert interviewer. Return only valid JSON." },
        { role: "user", content: prompt },
      ],
    });

    const parsed = safeJsonParse(response.choices[0].message.content);
    return parsed || { questions: [] };
  } catch (error) {
    console.error("AI Error (generateQuestions):", error);
    return { questions: [] };
  }
}

// -------------------------------
// Score an Answer
// -------------------------------
export async function scoreAnswer(question, answer) {
  const prompt = `
Question: "${question}"
Candidate's Answer: "${answer}"

Give a score between 1 and 10 and short feedback. Return JSON:
{
  "score": 8,
  "feedback": "Good explanation, but missed edge cases."
}
`;

  try {
    const response = await openai.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [
        { role: "system", content: "You are an expert evaluator. Return only valid JSON." },
        { role: "user", content: prompt },
      ],
    });

    const parsed = safeJsonParse(response.choices[0].message.content);
    return parsed || { score: 0, feedback: "Parsing failed." };
  } catch (error) {
    console.error("AI Error (scoreAnswer):", error);
    return { score: 0, feedback: "Error while scoring." };
  }
}

// -------------------------------
// Generate Final Summary
// -------------------------------
export async function generateSummary(results) {
  const prompt = `
These are the interview results:

${JSON.stringify(results, null, 2)}

Generate a final evaluation in JSON:
{
  "overallScore": 7.5,
  "strengths": ["Good React skills", "Clear communication"],
  "weaknesses": ["Weak in system design"],
  "recommendation": "Suitable for frontend roles."
}
`;

  try {
    const response = await openai.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [
        { role: "system", content: "You are an expert evaluator. Return only valid JSON." },
        { role: "user", content: prompt },
      ],
    });

    const parsed = safeJsonParse(response.choices[0].message.content);
    return parsed || {
      overallScore: 0,
      strengths: [],
      weaknesses: [],
      recommendation: "Parsing failed.",
    };
  } catch (error) {
    console.error("AI Error (generateSummary):", error);
    return {
      overallScore: 0,
      strengths: [],
      weaknesses: [],
      recommendation: "Error while generating summary.",
    };
  }
}