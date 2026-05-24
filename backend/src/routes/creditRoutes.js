"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const creditController_1 = require("../controllers/creditController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const hmacMiddleware_1 = require("../middleware/hmacMiddleware");
const router = (0, express_1.Router)();
router.get('/packages', creditController_1.CreditController.listPackages);
router.get('/balance', authMiddleware_1.authMiddleware, creditController_1.CreditController.getBalance);
router.post('/deduct', authMiddleware_1.authMiddleware, hmacMiddleware_1.hmacMiddleware, creditController_1.CreditController.deduct);
router.post('/topup', authMiddleware_1.authMiddleware, creditController_1.CreditController.topup); // Top-up might also need HMAC or admin check
exports.default = router;
