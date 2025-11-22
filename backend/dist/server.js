"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const humanize_routes_1 = __importDefault(require("./routes/humanize.routes"));
const detect_routes_1 = __importDefault(require("./routes/detect.routes"));
const history_routes_1 = __importDefault(require("./routes/history.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const envPath = path_1.default.resolve(__dirname, '../.env');
console.log('Loading .env from:', envPath);
if (fs_1.default.existsSync(envPath)) {
    const envContent = fs_1.default.readFileSync(envPath, 'utf8');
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
}
else {
    console.log('.env file not found!');
}
console.log('Environment variables loaded:');
console.log('PORT:', process.env.PORT);
console.log('GEMINI_API_KEY present:', !!process.env.GEMINI_API_KEY);
console.log('GROQ_API_KEY present:', !!process.env.GROQ_API_KEY);
const app = (0, express_1.default)();
const port = process.env.PORT || 5000;
// Request logging middleware
app.use((req, res, next) => {
    console.error(`[REQUEST] ${req.method} ${req.path}`);
    next();
});
// Middleware
app.use((0, cors_1.default)({
    origin: ['http://localhost:5173', 'http://localhost:5176', process.env.FRONTEND_URL || ''],
    credentials: true
}));
app.use(express_1.default.json());
// Routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/humanize', humanize_routes_1.default);
app.use('/api/detect', detect_routes_1.default);
app.use('/api/history', history_routes_1.default);
app.use('/api/user', user_routes_1.default);
app.get('/', (req, res) => {
    res.send('AI Text Humanizer Backend');
});
// Global Error Handler
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const status = err.status || 'error';
    res.status(statusCode).json({
        status,
        message: err.message,
    });
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
