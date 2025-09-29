import express from 'express';
import { addCandidate, getAllCandidates } from '../controllers/candidate.controller.js';
import { requireAuth } from '../middleware/isAuth.js';
import { singleUpload } from '../config/multer.js';

const CandidateRouter = express.Router();

// Add candidate route
CandidateRouter.post('/', singleUpload, addCandidate);

// Get all candidates route
CandidateRouter.get('/', requireAuth, getAllCandidates);

export default CandidateRouter;
