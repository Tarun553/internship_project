import express from 'express';
import { startInterview, submitAnswer, getInterviewStatus } from '../controllers/interview.controller.js';

const interviewRouter = express.Router();

// Start interview
interviewRouter.post('/start', startInterview);

// Submit answer
interviewRouter.post('/answer', submitAnswer);

// Get interview status
interviewRouter.get('/status/:candidateId/:interviewIndex', getInterviewStatus);

export default interviewRouter;