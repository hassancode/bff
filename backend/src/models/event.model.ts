import mongoose, { Schema, Document } from 'mongoose';

export interface IEvent extends Document {
  title: string;
  description: string;
  organizerId: string;
  groupId?: string;
  eventType: 'virtual' | 'in-person' | 'hybrid';
  startTime: Date;
  endTime: Date;
  location?: {
    address: string;
    city: string;
    state: string;
    country: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  virtualLink?: string;
  coverImage?: string;
  maxAttendees?: number;
  attendees: {
    userId: string;
    status: 'going' | 'maybe' | 'declined';
    rsvpedAt: Date;
  }[];
  tags: string[];
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    organizerId: { type: String, required: true },
    groupId: { type: String },
    eventType: {
      type: String,
      enum: ['virtual', 'in-person', 'hybrid'],
      required: true
    },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    location: {
      address: String,
      city: String,
      state: String,
      country: String,
      coordinates: {
        lat: Number,
        lng: Number
      }
    },
    virtualLink: { type: String },
    coverImage: { type: String },
    maxAttendees: { type: Number },
    attendees: [
      {
        userId: { type: String, required: true },
        status: {
          type: String,
          enum: ['going', 'maybe', 'declined'],
          default: 'going'
        },
        rsvpedAt: { type: Date, default: Date.now }
      }
    ],
    tags: [{ type: String }],
    isPublic: { type: Boolean, default: true }
  },
  {
    timestamps: true
  }
);

EventSchema.index({ title: 'text', description: 'text' });
EventSchema.index({ startTime: 1 });
EventSchema.index({ tags: 1 });
EventSchema.index({ 'location.coordinates': '2dsphere' });

export const Event = mongoose.model<IEvent>('Event', EventSchema);
