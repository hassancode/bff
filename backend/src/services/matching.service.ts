import Anthropic from '@anthropic-ai/sdk';
import { User, IUser } from '../models/user.model';
import { pgPool } from '../config/database';
import { config } from '../config';
import { AppError } from '../middleware/errorHandler';

export class MatchingService {
  private anthropic: Anthropic;

  constructor() {
    this.anthropic = new Anthropic({
      apiKey: config.anthropic.apiKey
    });
  }

  async findMatches(
    userId: string,
    limit: number = 10
  ): Promise<
    Array<{
      user: IUser;
      compatibilityScore: number;
      explanation: string;
    }>
  > {
    // Get current user
    const currentUser = await User.findById(userId);
    if (!currentUser) {
      throw new AppError('User not found', 404);
    }

    // Find potential matches (exclude self and existing connections)
    const existingConnections = await this.getExistingConnections(userId);
    const excludedIds = [userId, ...existingConnections];

    const potentialMatches = await User.find({
      _id: { $nin: excludedIds }
    })
      .limit(limit * 3)
      .select('-passwordHash');

    // Score and rank matches using AI
    const scoredMatches = await Promise.all(
      potentialMatches.map(async (match) => {
        const { score, explanation } = await this.calculateCompatibility(
          currentUser,
          match
        );
        return {
          user: match,
          compatibilityScore: score,
          explanation
        };
      })
    );

    // Sort by compatibility score and return top matches
    return scoredMatches
      .sort((a, b) => b.compatibilityScore - a.compatibilityScore)
      .slice(0, limit);
  }

  async calculateCompatibility(
    user1: IUser,
    user2: IUser
  ): Promise<{ score: number; explanation: string }> {
    // Calculate basic compatibility score based on shared interests
    const sharedInterests = user1.interests.filter((interest) =>
      user2.interests.includes(interest)
    );
    const sharedValues = user1.values.filter((value) =>
      user2.values.includes(value)
    );

    // Base score on overlaps
    let baseScore =
      (sharedInterests.length / Math.max(user1.interests.length, 1)) * 50 +
      (sharedValues.length / Math.max(user1.values.length, 1)) * 50;

    // Use AI to generate detailed compatibility analysis
    try {
      const prompt = `Analyze the compatibility between these two people for friendship:

Person 1:
- Interests: ${user1.interests.join(', ')}
- Values: ${user1.values.join(', ')}
- Bio: ${user1.bio || 'Not provided'}

Person 2:
- Interests: ${user2.interests.join(', ')}
- Values: ${user2.values.join(', ')}
- Bio: ${user2.bio || 'Not provided'}

Provide:
1. A compatibility score from 0-100
2. A brief explanation (2-3 sentences) of why they might connect well

Format your response as JSON:
{
  "score": <number>,
  "explanation": "<string>"
}`;

      const message = await this.anthropic.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 500,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      });

      const content = message.content[0];
      if (content.type === 'text') {
        const result = JSON.parse(content.text);
        return {
          score: result.score || baseScore,
          explanation: result.explanation || 'Compatible based on shared interests'
        };
      }
    } catch (error) {
      console.error('AI matching error:', error);
    }

    // Fallback to base score
    return {
      score: Math.round(baseScore),
      explanation: `You share ${sharedInterests.length} interests and ${sharedValues.length} values`
    };
  }

  async createConnection(
    userId: string,
    targetUserId: string,
    compatibilityScore: number,
    explanation: string
  ): Promise<void> {
    await pgPool.query(
      `INSERT INTO connections (user_id_1, user_id_2, status, compatibility_score, match_explanation)
       VALUES ($1, $2, 'pending', $3, $4)`,
      [userId, targetUserId, compatibilityScore, explanation]
    );
  }

  async respondToConnection(
    connectionId: string,
    status: 'accepted' | 'declined'
  ): Promise<void> {
    await pgPool.query(
      'UPDATE connections SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
      [status, connectionId]
    );
  }

  private async getExistingConnections(userId: string): Promise<string[]> {
    const result = await pgPool.query(
      `SELECT DISTINCT
        CASE
          WHEN user_id_1 = $1 THEN user_id_2
          ELSE user_id_1
        END as connection_id
       FROM connections
       WHERE (user_id_1 = $1 OR user_id_2 = $1)`,
      [userId]
    );

    return result.rows.map((row) => row.connection_id);
  }
}
