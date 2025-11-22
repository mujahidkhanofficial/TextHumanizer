"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const history_controller_1 = require("../controllers/history.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = express_1.default.Router();
router.use(auth_middleware_1.protect); // Protect all routes
router.get('/', history_controller_1.getHistory);
router.get('/:id', history_controller_1.getSession);
router.delete('/:id', history_controller_1.deleteSession);
exports.default = router;
