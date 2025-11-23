"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const detection_service_1 = require("../services/detection.service");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = express_1.default.Router();
router.post('/', auth_middleware_1.protect, async (req, res) => {
    const { text } = req.body;
    if (!text) {
        return res.status(400).json({ status: 'fail', message: 'Text is required' });
    }
    const result = await (0, detection_service_1.analyzeText)(text);
    res.status(200).json({
        status: 'success',
        data: result,
    });
});
exports.default = router;
