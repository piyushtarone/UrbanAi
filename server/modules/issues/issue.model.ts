import mongoose, { Schema, Document } from 'mongoose';

export interface IIssue extends Document {
  title: string;
  category: string;
  description: string;
  location: {
    lat: number;
    lng: number;
    address?: string;
  };
  status: 'pending' | 'verified' | 'resolved' | 'rejected';
  reporter: mongoose.Types.ObjectId;
  images: string[];
  impactRating: number;
  createdAt: Date;
  updatedAt: Date;
}

const IssueSchema: Schema = new Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    address: { type: String }
  },
  status: { 
    type: String, 
    enum: ['pending', 'verified', 'resolved', 'rejected'], 
    default: 'pending' 
  },
  reporter: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  images: [{ type: String }],
  impactRating: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model<IIssue>('Issue', IssueSchema);
