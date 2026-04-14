import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Job } from '@/lib/models';
import { getTokenFromRequest } from '@/lib/auth';

// GET /api/jobs - fetch all approved jobs (public) or all jobs (admin)
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const employerId = searchParams.get('employerId');
    const search = searchParams.get('search') || '';

    let query: Record<string, unknown> = {};

    if (status) {
      query.status = status;
    } else {
      // Default: only return approved jobs publicly
      const payload = getTokenFromRequest(request);
      if (!payload || payload.role !== 'Admin') {
        query.status = 'Approved';
      }
    }

    if (employerId) {
      query.employerId = employerId;
    }

    if (search) {
      query.$or = [
        { jobName: { $regex: search, $options: 'i' } },
        { companyName: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const jobs = await Job.find(query).populate('employerId', 'name email companyName').sort({ createdAt: -1 });

    return NextResponse.json({ jobs });
  } catch (error) {
    console.error('Get jobs error:', error);
    return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
  }
}

// POST /api/jobs - create a new job (Employer only)
export async function POST(request: NextRequest) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }
    if (payload.role !== 'Employer') {
      return NextResponse.json({ error: 'Only employers can post jobs' }, { status: 403 });
    }

    const body = await request.json();
    const { jobName, description, workingHours, salaryDescription, companyName, experienceRequired, location, category } = body;

    if (!jobName || !description || !workingHours || !salaryDescription || !companyName || !experienceRequired) {
      return NextResponse.json({ error: 'All required fields must be filled' }, { status: 400 });
    }

    await connectDB();

    const job = await Job.create({
      jobName,
      description,
      workingHours,
      salaryDescription,
      companyName,
      experienceRequired,
      location: location || 'Remote',
      category: category || 'General',
      employerId: payload.userId,
      status: 'Pending Approval',
    });

    return NextResponse.json({ message: 'Job posted successfully! Awaiting admin approval.', job }, { status: 201 });
  } catch (error) {
    console.error('Post job error:', error);
    return NextResponse.json({ error: 'Failed to post job' }, { status: 500 });
  }
}
