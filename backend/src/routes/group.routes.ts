import { Router } from 'express';
import { authenticateToken } from '../middleware/auth';
import { Group } from '../models/group.model';

const router = Router();

router.use(authenticateToken);

router.get('/', async (req, res, next) => {
  try {
    const groups = await Group.find().limit(50);
    res.json({ status: 'success', data: { groups } });
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const userId = (req as any).userId;
    const group = await Group.create({
      ...req.body,
      creatorId: userId,
      members: [{ userId, role: 'admin' }]
    });
    res.status(201).json({ status: 'success', data: { group } });
  } catch (error) {
    next(error);
  }
});

export default router;
