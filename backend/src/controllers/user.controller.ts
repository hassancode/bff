import { Request, Response, NextFunction } from 'express';
import { User } from '../models/user.model';
import { AppError } from '../middleware/errorHandler';

export class UserController {
  async updateProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req as any).userId;
      const updates = req.body;

      // Don't allow updating sensitive fields
      delete updates.email;
      delete updates.passwordHash;

      const user = await User.findByIdAndUpdate(userId, updates, {
        new: true,
        runValidators: true
      }).select('-passwordHash');

      if (!user) {
        throw new AppError('User not found', 404);
      }

      res.json({
        status: 'success',
        data: { user }
      });
    } catch (error) {
      next(error);
    }
  }

  async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.params;

      const user = await User.findById(userId).select('-passwordHash');

      if (!user) {
        throw new AppError('User not found', 404);
      }

      res.json({
        status: 'success',
        data: { user }
      });
    } catch (error) {
      next(error);
    }
  }

  async searchUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const { query, interests, location } = req.query;
      const filters: any = {};

      if (query) {
        filters.$or = [
          { firstName: { $regex: query, $options: 'i' } },
          { lastName: { $regex: query, $options: 'i' } },
          { bio: { $regex: query, $options: 'i' } }
        ];
      }

      if (interests) {
        const interestArray = (interests as string).split(',');
        filters.interests = { $in: interestArray };
      }

      if (location) {
        filters['location.city'] = { $regex: location, $options: 'i' };
      }

      const users = await User.find(filters)
        .select('-passwordHash')
        .limit(50);

      res.json({
        status: 'success',
        data: { users }
      });
    } catch (error) {
      next(error);
    }
  }
}
