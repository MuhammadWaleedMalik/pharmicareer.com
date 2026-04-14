import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Application, Job } from '@/lib/models';
import { getTokenFromRequest } from '@/lib/auth';

// PATCH /api/applications/[id]
export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });

    await connectDB();
    const application = await Application.findById(params.id).populate('jobId');
    if (!application) return NextResponse.json({ error: 'Application not found' }, { status: 404 });

    const { status, coverLetter } = await request.json();

    // Employer can accept or reject
    if (payload.role === 'Employer') {
      const job = await Job.findById(application.jobId);
      if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });
      if (job.employerId.toString() !== payload.userId) {
        return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
      }
      if (status === 'Accepted') {
        application.status = 'Accepted';
        await application.save();
        // Close the job when an application is accepted
        job.status = 'Closed';
        await job.save();
        return NextResponse.json({ message: 'Application accepted and job closed successfully!' });
      }
      if (status === 'Rejected') {
        application.status = 'Rejected';
        await application.save();
        return NextResponse.json({ message: 'Application rejected' });
      }
    }

    // JobSeeker can update their own application cover letter
    if (payload.role === 'JobSeeker') {
      if (application.seekerId.toString() !== payload.userId) {
        return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
      }
      if (coverLetter !== undefined) application.coverLetter = coverLetter;
      if (status === 'Deleted') application.status = 'Deleted';
      await application.save();
      return NextResponse.json({ message: 'Application updated' });
    }

    // Admin can do anything
    if (payload.role === 'Admin') {
      if (status) application.status = status as 'Pending' | 'Accepted' | 'Rejected' | 'Deleted';
      await application.save();
      return NextResponse.json({ message: 'Application updated' });
    }

    return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
  } catch (error) {
    console.error('Update application error:', error);
    return NextResponse.json({ error: 'Failed to update application' }, { status: 500 });
  }
}

// DELETE /api/applications/[id]
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });

    await connectDB();
    const application = await Application.findById(params.id);
    if (!application) return NextResponse.json({ error: 'Application not found' }, { status: 404 });

    if (
      payload.role === 'Admin' ||
      application.seekerId.toString() === payload.userId
    ) {
      await Application.findByIdAndDelete(params.id);
      return NextResponse.json({ message: 'Application deleted' });
    }

    return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
  } catch (error) {
    console.error('Delete application error:', error);
    return NextResponse.json({ error: 'Failed to delete application' }, { status: 500 });
  }
}
