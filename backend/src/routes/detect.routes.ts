import express, { Request, Response } from 'express';
import { analyzeText } from '../services/detection.service';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

router.post('/', protect, async (req: Request, res: Response) => {
    const { text } = req.body;
    if (!text) {
        return res.status(400).json({ status: 'fail', message: 'Text is required' });
    }

    const result = await analyzeText(text);

    res.status(200).json({
        status: 'success',
        data: result,
    });
});

export default router;
