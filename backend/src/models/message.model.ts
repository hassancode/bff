import mongoose, { Schema, Document } from 'mongoose';

export interface IMessage extends Document {
  conversationId: string;
  senderId: string;
  receiverId?: string;
  content: string;
  type: 'text' | 'image' | 'file';
  attachments?: {
    url: string;
    type: string;
    name: string;
  }[];
  readBy: string[];
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema: Schema = new Schema(
  {
    conversationId: { type: String, required: true, index: true },
    senderId: { type: String, required: true, index: true },
    receiverId: { type: String },
    content: { type: String, required: true },
    type: { type: String, enum: ['text', 'image', 'file'], default: 'text' },
    attachments: [
      {
        url: String,
        type: String,
        name: String
      }
    ],
    readBy: [{ type: String }]
  },
  {
    timestamps: true
  }
);

MessageSchema.index({ conversationId: 1, createdAt: -1 });

export const Message = mongoose.model<IMessage>('Message', MessageSchema);
