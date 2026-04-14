import mongoose, { Schema, Document, Model } from 'mongoose';

// ============================================================
// USER MODEL
// ============================================================
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  phoneNumber?: string;
  description?: string;
  experience?: string;
  profession?: string;
  companyName?: string;
  role: 'Admin' | 'Employer' | 'JobSeeker';
  status: 'Active' | 'Temporarily Banned' | 'Deleted';
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    phoneNumber: { type: String, default: '' },
    description: { type: String, default: '' },
    experience: { type: String, default: '' },
    profession: { type: String, default: '' },
    companyName: { type: String, default: '' },
    role: { type: String, enum: ['Admin', 'Employer', 'JobSeeker'], required: true },
    status: { type: String, enum: ['Active', 'Temporarily Banned', 'Deleted'], default: 'Active' },
  },
  { timestamps: true }
);

// ============================================================
// JOB MODEL
// ============================================================
export interface IJob extends Document {
  jobName: string;
  description: string;
  workingHours: string;
  salaryDescription: string;
  companyName: string;
  experienceRequired: string;
  location?: string;
  category?: string;
  employerId: mongoose.Types.ObjectId;
  status: 'Pending Approval' | 'Approved' | 'Closed';
  createdAt: Date;
  updatedAt: Date;
}

const JobSchema = new Schema<IJob>(
  {
    jobName: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    workingHours: { type: String, required: true },
    salaryDescription: { type: String, required: true },
    companyName: { type: String, required: true },
    experienceRequired: { type: String, required: true },
    location: { type: String, default: 'Remote' },
    category: { type: String, default: 'General' },
    employerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['Pending Approval', 'Approved', 'Closed'], default: 'Pending Approval' },
  },
  { timestamps: true }
);

// ============================================================
// APPLICATION MODEL
// ============================================================
export interface IApplication extends Document {
  jobId: mongoose.Types.ObjectId;
  seekerId: mongoose.Types.ObjectId;
  coverLetter?: string;
  status: 'Pending' | 'Accepted' | 'Rejected' | 'Deleted';
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema = new Schema<IApplication>(
  {
    jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
    seekerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    coverLetter: { type: String, default: '' },
    status: { type: String, enum: ['Pending', 'Accepted', 'Rejected', 'Deleted'], default: 'Pending' },
  },
  { timestamps: true }
);

// Prevent duplicate applications
ApplicationSchema.index({ jobId: 1, seekerId: 1 }, { unique: true });

// ============================================================
// MODEL EXPORTS (with Next.js hot-reload safety)
// ============================================================
export const User: Model<IUser> =
  (mongoose.models.User as Model<IUser>) || mongoose.model<IUser>('User', UserSchema);

export const Job: Model<IJob> =
  (mongoose.models.Job as Model<IJob>) || mongoose.model<IJob>('Job', JobSchema);

export const Application: Model<IApplication> =
  (mongoose.models.Application as Model<IApplication>) ||
  mongoose.model<IApplication>('Application', ApplicationSchema);
