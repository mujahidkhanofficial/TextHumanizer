import express from 'express';
import { getHistory, getSession, deleteSession } from '../controllers/history.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

router.use(protect); // Protect all routes

router.get('/', getHistory);
router.get('/:id', getSession);
router.delete('/:id', deleteSession);

export default router;
