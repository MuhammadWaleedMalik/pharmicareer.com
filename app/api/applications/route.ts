import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Application, Job } from '@/lib/models';
import { getTokenFromRequest } from '@/lib/auth';

// GET /api/applications
export async function GET(request: NextRequest) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });

    await connectDB();
    const { searchParams } = new URL(request.url);
    const jobId = searchParams.get('jobId');
    const seekerId = searchParams.get('seekerId');

    let query: Record<string, unknown> = {};

    if (payload.role === 'Admin') {
      if (jobId) query.jobId = jobId;
      if (seekerId) query.seekerId = seekerId;
    } else if (payload.role === 'Employer') {
      // Get all job IDs from this employer
      const employerJobs = await Job.find({ employerId: payload.userId }).select('_id');
      const jobIds = employerJobs.map(j => j._id);
      query.jobId = { $in: jobIds };
      if (jobId) query.jobId = jobId;
    } else if (payload.role === 'JobSeeker') {
      query.seekerId = payload.userId;
    }

    const applications = await Application.find(query)
      .populate('jobId', 'jobName companyName status location salaryDescription')
      .populate('seekerId', 'name email profession experience description phoneNumber')
      .sort({ createdAt: -1 });

    return NextResponse.json({ applications });
  } catch (error) {
    console.error('Get applications error:', error);
    return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 });
  }
}

// POST /api/applications
export async function POST(request: NextRequest) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    if (payload.role !== 'JobSeeker') {
      return NextResponse.json({ error: 'Only job seekers can apply to jobs' }, { status: 403 });
    }

    const { jobId, coverLetter } = await request.json();
    if (!jobId) return NextResponse.json({ error: 'Job ID is required' }, { status: 400 });

    await connectDB();

    const job = await Job.findById(jobId);
    if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    if (job.status !== 'Approved') {
      return NextResponse.json({ error: 'This job is not accepting applications' }, { status: 400 });
    }

    const existing = await Application.findOne({ jobId, seekerId: payload.userId });
    if (existing) {
      return NextResponse.json({ error: 'You have already applied to this job' }, { status: 409 });
    }

    const application = await Application.create({
      jobId,
      seekerId: payload.userId,
      coverLetter: coverLetter || '',
      status: 'Pending',
    });

    return NextResponse.json({ message: 'Application submitted successfully!', application }, { status: 201 });
  } catch (error) {
    console.error('Apply error:', error);
    return NextResponse.json({ error: 'Failed to submit application' }, { status: 500 });
  }
}
