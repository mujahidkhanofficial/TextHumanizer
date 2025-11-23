import express, { Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './routes/auth.routes';
import humanizeRoutes from './routes/humanize.routes';
import detectRoutes from './routes/detect.routes';
import historyRoutes from './routes/history.routes';
import userRoutes from './routes/user.routes';
import { AppError } from './utils/errors';

import fs from 'fs';
import path from 'path';

const envPath = path.resolve(__dirname, '../.env');
console.log('Loading .env from:', envPath);
if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    console.log('--- .env Content Start ---');
    console.log(envContent);
    console.log('--- .env Content End ---');

    // Manually parse and set environment variables
    envContent.split('\n').forEach(line => {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#')) {
            const [key, ...valueParts] = trimmed.split('=');
            if (key && valueParts.length > 0) {
                let value = valueParts.join('=').trim();
                // Remove quotes if present
                if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
                    value = value.slice(1, -1);
                }
                process.env[key.trim()] = value;
                console.log(`Set ${key.trim()} = ${value.substring(0, 10)}...`);
            }
        }
    });
} else {
    console.log('.env file not found!');
}

console.log('Environment variables loaded:');
console.log('PORT:', process.env.PORT);
console.log('GEMINI_API_KEY present:', !!process.env.GEMINI_API_KEY);
console.log('GROQ_API_KEY present:', !!process.env.GROQ_API_KEY);

const app = express();
const port = process.env.PORT || 5000;

// Request logging middleware
app.use((req, res, next) => {
    console.error(`[REQUEST] ${req.method} ${req.path}`);
    next();
});

// Middleware
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5176', process.env.FRONTEND_URL || ''],
    credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/humanize', humanizeRoutes);
app.use('/api/detect', detectRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/user', userRoutes);

app.get('/', (req, res) => {
    res.send('AI Text Humanizer Backend');
});

// Global Error Handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    const statusCode = err.statusCode || 500;
    const status = err.status || 'error';

    res.status(statusCode).json({
        status,
        message: err.message,
    });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`[SYSTEM] Server restarted at ${new Date().toISOString()}`);
});
