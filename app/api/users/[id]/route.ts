import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { User } from '@/lib/models';
import { getTokenFromRequest } from '@/lib/auth';
import bcrypt from 'bcryptjs';

// GET /api/users/[id]
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const user = await User.findById(params.id).select('-password');
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 });
  }
}

// PATCH /api/users/[id]
export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });

    await connectDB();
    const body = await request.json();

    // Admin can update status (ban/delete)
    if (payload.role === 'Admin') {
      const user = await User.findByIdAndUpdate(params.id, { $set: body }, { new: true }).select('-password');
      if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
      return NextResponse.json({ message: 'User updated', user });
    }

    // User can update their own profile
    if (payload.userId === params.id) {
      const allowedFields: Record<string, unknown> = {};
      const { name, phoneNumber, description, experience, profession, companyName, password } = body;
      if (name) allowedFields.name = name;
      if (phoneNumber !== undefined) allowedFields.phoneNumber = phoneNumber;
      if (description !== undefined) allowedFields.description = description;
      if (experience !== undefined) allowedFields.experience = experience;
      if (profession !== undefined) allowedFields.profession = profession;
      if (companyName !== undefined) allowedFields.companyName = companyName;
      if (password) {
        if (password.length < 6) return NextResponse.json({ error: 'Password too short' }, { status: 400 });
        allowedFields.password = await bcrypt.hash(password, 12);
      }

      const user = await User.findByIdAndUpdate(params.id, { $set: allowedFields }, { new: true }).select('-password');
      if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });
      return NextResponse.json({ message: 'Profile updated successfully', user });
    }

    return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
  } catch (error) {
    console.error('Update user error:', error);
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}

// DELETE /api/users/[id] - Admin only
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const payload = getTokenFromRequest(request);
    if (!payload || payload.role !== 'Admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    await connectDB();
    await User.findByIdAndUpdate(params.id, { status: 'Deleted' });
    return NextResponse.json({ message: 'User deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 });
  }
}
