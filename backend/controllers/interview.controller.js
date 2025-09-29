import Candidate from '../models/candidates.model.js';
import { generateQuestions, scoreAnswer, generateSummary } from '../config/ai.js';

// Start interview for a candidate
// export const startInterview = async (req, res) => {
//     try {
//         const { candidateId, role = "Full Stack Developer" } = req.body;
//         console.log(candidateId, role);
        
//         const candidate = await Candidate.findById(candidateId);
//         if (!candidate) {
//             return res.status(404).json({ error: "Candidate not found" });
//         }

//         // Generate questions based on role and resume
//         const questions = await generateQuestions(role, "easy", candidate.resumeText);
        
//         // Create new interview session
//         const interview = {
//             startedAt: new Date(),
//             questions: questions.map(q => ({ 
//                 difficulty: q.difficulty, 
//                 questionText: q.questionText,
//                 timeLimit: q.timeLimit 
//             }))
//         };

//         candidate.interviews.push(interview);
//         candidate.status = "interviewed";
//         await candidate.save();

//         const interviewIndex = candidate.interviews.length - 1;
        
//         res.json({
//             success: true,
//             candidateId: candidate._id,
//             interviewIndex,
//             currentQuestion: 0,
//             question: questions[0],
//             totalQuestions: questions.length
//         });
//     } catch (error) {
//         console.error("Start interview error:", error);
//         res.status(500).json({ error: "Failed to start interview" });
//     }
// };
// Start interview for a candidate
export const startInterview = async (req, res) => {
    try {
        const { candidateId, role = "Full Stack Developer" } = req.body;
        console.log(candidateId, role);
        
        const candidate = await Candidate.findById(candidateId);
        if (!candidate) {
            return res.status(404).json({ error: "Candidate not found" });
        }

        // Generate questions from AI
        const result = await generateQuestions(candidate.resumeText);
        const questions = result.questions || [];

        if (questions.length === 0) {
            return res.status(500).json({ error: "No questions generated" });
        }

        // Create new interview session
        const interview = {
            startedAt: new Date(),
            questions: questions.map((q, index) => ({ 
                difficulty: q.difficulty || "medium",   // fallback
                questionText: q.question || q.questionText || `Q${index + 1}`,
                timeLimit: q.timeLimit || 120
            }))
        };

        candidate.interviews.push(interview);
        candidate.status = "interviewed";
        await candidate.save();

        const interviewIndex = candidate.interviews.length - 1;
        
        res.json({
            success: true,
            candidateId: candidate._id,
            interviewIndex,
            currentQuestion: 0,
            question: interview.questions[0],
            totalQuestions: interview.questions.length
        });
    } catch (error) {
        console.error("Start interview error:", error);
        res.status(500).json({ error: "Failed to start interview" });
    }
};


// Submit answer and get next question
// export const submitAnswer = async (req, res) => {
//     try {
//         const { candidateId, interviewIndex, questionIndex, answer } = req.body;
        
//         const candidate = await Candidate.findById(candidateId);
//         if (!candidate || !candidate.interviews[interviewIndex]) {
//             return res.status(404).json({ error: "Interview not found" });
//         }

//         const interview = candidate.interviews[interviewIndex];
//         const question = interview.questions[questionIndex];
        
//         // Score the answer
//         const score = await scoreAnswer(question.questionText, answer);
        
//         // Save answer
//         question.answer = {
//             text: answer,
//             score: score,
//             submittedAt: new Date()
//         };

//         const nextQuestionIndex = questionIndex + 1;
        
//         // Check if interview is complete
//         if (nextQuestionIndex >= interview.questions.length) {
//             // Calculate final score
//             const totalScore = interview.questions.reduce((sum, q) => sum + (q.answer?.score || 0), 0);
//             const finalScore = Math.round(totalScore / interview.questions.length);
            
//             // Generate summary
//             const summary = await generateSummary(
//                 interview.questions, 
//                 interview.questions.map(q => q.answer),
//                 finalScore
//             );
            
//             interview.completedAt = new Date();
//             interview.finalScore = finalScore;
//             interview.summary = summary;
//             candidate.status = "completed";
            
//             await candidate.save();
            
//             return res.json({
//                 success: true,
//                 completed: true,
//                 finalScore,
//                 summary,
//                 message: "Interview completed!"
//             });
//         }

//         await candidate.save();

//         // Return next question
//         res.json({
//             success: true,
//             completed: false,
//             currentQuestion: nextQuestionIndex,
//             question: interview.questions[nextQuestionIndex],
//             totalQuestions: interview.questions.length,
//             currentScore: score
//         });
        
//     } catch (error) {
//         console.error("Submit answer error:", error);
//         res.status(500).json({ error: "Failed to submit answer" });
//     }
// };
// Submit answer and get next question
export const submitAnswer = async (req, res) => {
    try {
        const { candidateId, interviewIndex, questionIndex, answer } = req.body;
        
        const candidate = await Candidate.findById(candidateId);
        if (!candidate || !candidate.interviews[interviewIndex]) {
            return res.status(404).json({ error: "Interview not found" });
        }

        const interview = candidate.interviews[interviewIndex];
        const question = interview.questions[questionIndex];
        
        // Score the answer (AI returns { score: Number, feedback: String })
        const evaluation = await scoreAnswer(question.questionText, answer);

        // Save answer
        question.answer = {
            text: answer,
            score: evaluation.score || 0,      // numeric
            feedback: evaluation.feedback || "", // explanation
            submittedAt: new Date()
        };

        const nextQuestionIndex = questionIndex + 1;
        
        // Check if interview is complete
        if (nextQuestionIndex >= interview.questions.length) {
            const totalScore = interview.questions.reduce((sum, q) => sum + (q.answer?.score || 0), 0);
            const finalScore = Math.round(totalScore / interview.questions.length);
            
            // Prepare results for AI summary generation
            const results = interview.questions.map((q, index) => ({
                questionIndex: index + 1,
                question: q.questionText,
                answer: q.answer?.text || 'No answer provided',
                score: q.answer?.score || 0,
                feedback: q.answer?.feedback || ''
            }));
            
            const summary = await generateSummary(results);
            
            interview.completedAt = new Date();
            interview.finalScore = finalScore;
            interview.summary = summary;
            candidate.status = "completed";
            
            await candidate.save();
            
            return res.json({
                success: true,
                completed: true,
                finalScore,
                summary,
                message: "Interview completed!"
            });
        }

        await candidate.save();

        res.json({
            success: true,
            completed: false,
            currentQuestion: nextQuestionIndex,
            question: interview.questions[nextQuestionIndex],
            totalQuestions: interview.questions.length,
            currentScore: evaluation.score,
            feedback: evaluation.feedback
        });
        
    } catch (error) {
        console.error("Submit answer error:", error);
        res.status(500).json({ error: "Failed to submit answer" });
    }
};


// Get interview status/progress
export const getInterviewStatus = async (req, res) => {
    try {
        const { candidateId, interviewIndex } = req.params;
        
        const candidate = await Candidate.findById(candidateId);
        if (!candidate || !candidate.interviews[interviewIndex]) {
            return res.status(404).json({ error: "Interview not found" });
        }

        const interview = candidate.interviews[interviewIndex];
        
        res.json({
            success: true,
            interview: {
                startedAt: interview.startedAt,
                completedAt: interview.completedAt,
                finalScore: interview.finalScore,
                summary: interview.summary,
                questions: interview.questions.map((q, index) => ({
                    index,
                    difficulty: q.difficulty,
                    questionText: q.questionText,
                    answer: q.answer,
                    timeLimit: q.timeLimit
                }))
            }
        });
    } catch (error) {
        console.error("Get interview status error:", error);
        res.status(500).json({ error: "Failed to get interview status" });
    }
};