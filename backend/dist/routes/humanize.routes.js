"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const humanize_controller_1 = require("../controllers/humanize.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const rateLimit_middleware_1 = require("../middleware/rateLimit.middleware");
const router = express_1.default.Router();
router.post('/', auth_middleware_1.protect, rateLimit_middleware_1.humanizeLimiter, humanize_controller_1.humanize);
exports.default = router;
