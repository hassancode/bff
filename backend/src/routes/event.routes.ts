import { Router } from 'express';
import { authenticateToken } from '../middleware/auth';
import { Event } from '../models/event.model';

const router = Router();

router.use(authenticateToken);

router.get('/', async (req, res, next) => {
  try {
    const events = await Event.find({ startTime: { $gte: new Date() } })
      .sort({ startTime: 1 })
      .limit(50);
    res.json({ status: 'success', data: { events } });
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const userId = (req as any).userId;
    const event = await Event.create({
      ...req.body,
      organizerId: userId,
      attendees: [{ userId, status: 'going' }]
    });
    res.status(201).json({ status: 'success', data: { event } });
  } catch (error) {
    next(error);
  }
});

export default router;
