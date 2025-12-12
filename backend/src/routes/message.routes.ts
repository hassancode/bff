import { Router } from 'express';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.use(authenticateToken);

// Message routes will be implemented via WebSocket
router.get('/conversations', (req, res) => {
  res.json({ status: 'success', data: { conversations: [] } });
});

export default router;
