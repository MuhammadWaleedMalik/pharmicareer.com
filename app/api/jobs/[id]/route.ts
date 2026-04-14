import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Job, Application } from '@/lib/models';
import { getTokenFromRequest } from '@/lib/auth';
import mongoose from 'mongoose';

// GET /api/jobs/[id]
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const job = await Job.findById(params.id).populate('employerId', 'name email companyName description');
    if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    return NextResponse.json({ job });
  } catch (error) {
    console.error('Get job error:', error);
    return NextResponse.json({ error: 'Failed to fetch job' }, { status: 500 });
  }
}

// PATCH /api/jobs/[id]
export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });

    await connectDB();
    const job = await Job.findById(params.id);
    if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });

    const body = await request.json();

    // Admin can approve/disapprove
    if (payload.role === 'Admin') {
      const { status } = body;
      if (status) job.status = status;
      await job.save();
      return NextResponse.json({ message: 'Job updated', job });
    }

    // Employer can update their own job
    if (payload.role === 'Employer') {
      if (job.employerId.toString() !== payload.userId) {
        return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
      }
      const fields = ['jobName', 'description', 'workingHours', 'salaryDescription', 'companyName', 'experienceRequired', 'location', 'category'];
      fields.forEach(f => { if (body[f] !== undefined) (job as unknown as Record<string, unknown>)[f] = body[f]; });
      await job.save();
      return NextResponse.json({ message: 'Job updated', job });
    }

    return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
  } catch (error) {
    console.error('Update job error:', error);
    return NextResponse.json({ error: 'Failed to update job' }, { status: 500 });
  }
}

// DELETE /api/jobs/[id]
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });

    await connectDB();
    const job = await Job.findById(params.id);
    if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });

    if (payload.role === 'Admin' || (payload.role === 'Employer' && job.employerId.toString() === payload.userId)) {
      await Job.findByIdAndDelete(params.id);
      // Also delete related applications
      await Application.deleteMany({ jobId: new mongoose.Types.ObjectId(params.id) });
      return NextResponse.json({ message: 'Job deleted' });
    }

    return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
  } catch (error) {
    console.error('Delete job error:', error);
    return NextResponse.json({ error: 'Failed to delete job' }, { status: 500 });
  }
}
