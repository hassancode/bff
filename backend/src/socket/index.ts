import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import { Message } from '../models/message.model';
import { logger } from '../utils/logger';

export const initializeSocketServer = (io: Server) => {
  // Authentication middleware for Socket.IO
  io.use((socket: Socket, next) => {
    const token = socket.handshake.auth.token;

    if (!token) {
      return next(new Error('Authentication error'));
    }

    try {
      const decoded = jwt.verify(token, config.jwt.secret) as {
        userId: string;
      };
      (socket as any).userId = decoded.userId;
      next();
    } catch (err) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket: Socket) => {
    const userId = (socket as any).userId;
    logger.info(`User connected: ${userId}`);

    // Join user's personal room
    socket.join(`user:${userId}`);

    // Handle sending messages
    socket.on(
      'send_message',
      async (data: {
        conversationId: string;
        receiverId: string;
        content: string;
      }) => {
        try {
          const message = await Message.create({
            conversationId: data.conversationId,
            senderId: userId,
            receiverId: data.receiverId,
            content: data.content,
            type: 'text',
            readBy: [userId]
          });

          // Send to receiver
          io.to(`user:${data.receiverId}`).emit('new_message', message);

          // Confirm to sender
          socket.emit('message_sent', message);
        } catch (error) {
          socket.emit('error', { message: 'Failed to send message' });
        }
      }
    );

    // Handle typing indicators
    socket.on('typing', (data: { conversationId: string; receiverId: string }) => {
      io.to(`user:${data.receiverId}`).emit('user_typing', {
        conversationId: data.conversationId,
        userId
      });
    });

    // Handle marking messages as read
    socket.on('mark_read', async (data: { messageIds: string[] }) => {
      try {
        await Message.updateMany(
          { _id: { $in: data.messageIds } },
          { $addToSet: { readBy: userId } }
        );
      } catch (error) {
        logger.error('Error marking messages as read:', error);
      }
    });

    socket.on('disconnect', () => {
      logger.info(`User disconnected: ${userId}`);
    });
  });

  logger.info('✅ Socket.IO server initialized');
};
