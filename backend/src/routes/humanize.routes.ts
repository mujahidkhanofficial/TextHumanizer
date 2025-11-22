import express from 'express';
import { humanize } from '../controllers/humanize.controller';
import { protect } from '../middleware/auth.middleware';
import { humanizeLimiter } from '../middleware/rateLimit.middleware';

const router = express.Router();

router.post('/', protect, humanizeLimiter, humanize);

export default router;
