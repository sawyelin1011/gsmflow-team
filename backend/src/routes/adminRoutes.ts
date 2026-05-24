import { Router } from 'express';
import { AdminController } from '../controllers/adminController';
import { authMiddleware } from '../middleware/authMiddleware';
import { adminMiddleware } from '../middleware/adminMiddleware';

const router = Router();

router.use(authMiddleware, adminMiddleware);

router.get('/users', AdminController.listUsers);
router.post('/users/balance', AdminController.updateUserBalance);
router.get('/logs', AdminController.getAllDeviceLogs);
router.get('/stats', AdminController.getDashboardStats);

router.post('/packages', AdminController.createCreditPackage);
router.put('/packages/:id', AdminController.updateCreditPackage);

export default router;
