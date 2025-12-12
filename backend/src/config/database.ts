import { Pool } from 'pg';
import mongoose from 'mongoose';
import { createClient } from 'redis';
import { config } from './index';
import { logger } from '../utils/logger';

// PostgreSQL connection
export const pgPool = new Pool({
  host: config.postgres.host,
  port: config.postgres.port,
  database: config.postgres.database,
  user: config.postgres.user,
  password: config.postgres.password,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});

// MongoDB connection
export const connectMongoDB = async () => {
  try {
    await mongoose.connect(config.mongodb.uri);
    logger.info('✅ MongoDB connected successfully');
  } catch (error) {
    logger.error('❌ MongoDB connection error:', error);
    throw error;
  }
};

// Redis connection
export const redisClient = createClient({
  socket: {
    host: config.redis.host,
    port: config.redis.port
  },
  password: config.redis.password || undefined
});

redisClient.on('error', (err) => logger.error('Redis Client Error:', err));
redisClient.on('connect', () => logger.info('✅ Redis connected successfully'));

// Connect all databases
export const connectDatabases = async () => {
  try {
    // Test PostgreSQL connection
    const pgClient = await pgPool.connect();
    logger.info('✅ PostgreSQL connected successfully');
    pgClient.release();

    // Connect to MongoDB
    await connectMongoDB();

    // Connect to Redis
    await redisClient.connect();

    logger.info('✅ All databases connected successfully');
  } catch (error) {
    logger.error('❌ Database connection failed:', error);
    throw error;
  }
};

// Graceful shutdown
export const closeDatabases = async () => {
  await pgPool.end();
  await mongoose.connection.close();
  await redisClient.quit();
  logger.info('All database connections closed');
};
