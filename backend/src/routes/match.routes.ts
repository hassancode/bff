import { Router } from 'express';
import { MatchController } from '../controllers/match.controller';
import { authenticateToken } from '../middleware/auth';

const router = Router();
const matchController = new MatchController();

router.use(authenticateToken);

router.get('/', matchController.getMatches);
router.post('/connection', matchController.createConnection);
router.put('/connection/:connectionId', matchController.respondToConnection);

export default router;
