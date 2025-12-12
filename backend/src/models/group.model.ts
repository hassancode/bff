import mongoose, { Schema, Document } from 'mongoose';

export interface IGroup extends Document {
  name: string;
  description: string;
  category: string;
  coverImage?: string;
  creatorId: string;
  members: {
    userId: string;
    role: 'admin' | 'moderator' | 'member';
    joinedAt: Date;
  }[];
  isPrivate: boolean;
  tags: string[];
  rules?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const GroupSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    coverImage: { type: String },
    creatorId: { type: String, required: true },
    members: [
      {
        userId: { type: String, required: true },
        role: {
          type: String,
          enum: ['admin', 'moderator', 'member'],
          default: 'member'
        },
        joinedAt: { type: Date, default: Date.now }
      }
    ],
    isPrivate: { type: Boolean, default: false },
    tags: [{ type: String }],
    rules: [{ type: String }]
  },
  {
    timestamps: true
  }
);

GroupSchema.index({ name: 'text', description: 'text' });
GroupSchema.index({ category: 1 });
GroupSchema.index({ tags: 1 });

export const Group = mongoose.model<IGroup>('Group', GroupSchema);
