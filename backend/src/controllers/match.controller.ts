import { Request, Response, NextFunction } from 'express';
import { MatchingService } from '../services/matching.service';
import { AppError } from '../middleware/errorHandler';

const matchingService = new MatchingService();

export class MatchController {
  async getMatches(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req as any).userId;
      const limit = parseInt(req.query.limit as string) || 10;

      const matches = await matchingService.findMatches(userId, limit);

      res.json({
        status: 'success',
        data: { matches }
      });
    } catch (error) {
      next(error);
    }
  }

  async createConnection(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req as any).userId;
      const { targetUserId, compatibilityScore, explanation } = req.body;

      await matchingService.createConnection(
        userId,
        targetUserId,
        compatibilityScore,
        explanation
      );

      res.status(201).json({
        status: 'success',
        message: 'Connection request sent'
      });
    } catch (error) {
      next(error);
    }
  }

  async respondToConnection(req: Request, res: Response, next: NextFunction) {
    try {
      const { connectionId } = req.params;
      const { status } = req.body;

      if (!['accepted', 'declined'].includes(status)) {
        throw new AppError('Invalid status', 400);
      }

      await matchingService.respondToConnection(connectionId, status);

      res.json({
        status: 'success',
        message: `Connection ${status}`
      });
    } catch (error) {
      next(error);
    }
  }
}
