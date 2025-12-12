import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  gender?: string;
  location?: {
    city: string;
    state: string;
    country: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  bio?: string;
  profilePhoto?: string;
  interests: string[];
  values: string[];
  personality?: {
    openness?: number;
    conscientiousness?: number;
    extraversion?: number;
    agreeableness?: number;
    neuroticism?: number;
  };
  preferences?: {
    ageRange?: { min: number; max: number };
    gender?: string[];
    maxDistance?: number;
  };
  isVerified: boolean;
  isPremium: boolean;
  createdAt: Date;
  updatedAt: Date;
  lastActive: Date;
}

const UserSchema: Schema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    gender: { type: String },
    location: {
      city: String,
      state: String,
      country: String,
      coordinates: {
        lat: Number,
        lng: Number
      }
    },
    bio: { type: String, maxlength: 500 },
    profilePhoto: { type: String },
    interests: [{ type: String }],
    values: [{ type: String }],
    personality: {
      openness: { type: Number, min: 0, max: 100 },
      conscientiousness: { type: Number, min: 0, max: 100 },
      extraversion: { type: Number, min: 0, max: 100 },
      agreeableness: { type: Number, min: 0, max: 100 },
      neuroticism: { type: Number, min: 0, max: 100 }
    },
    preferences: {
      ageRange: {
        min: { type: Number, default: 18 },
        max: { type: Number, default: 100 }
      },
      gender: [{ type: String }],
      maxDistance: { type: Number, default: 50 }
    },
    isVerified: { type: Boolean, default: false },
    isPremium: { type: Boolean, default: false },
    lastActive: { type: Date, default: Date.now }
  },
  {
    timestamps: true
  }
);

UserSchema.index({ email: 1 });
UserSchema.index({ interests: 1 });
UserSchema.index({ 'location.coordinates': '2dsphere' });

export const User = mongoose.model<IUser>('User', UserSchema);
