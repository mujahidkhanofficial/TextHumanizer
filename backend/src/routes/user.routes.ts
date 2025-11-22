import express from 'express';
import { getUsage } from '../controllers/user.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

router.use(protect);

router.get('/usage', getUsage);

export default router;
