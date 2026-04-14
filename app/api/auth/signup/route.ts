import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/mongodb';
import { User } from '@/lib/models';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password, phoneNumber, role, description, experience, profession, companyName } = body;

    if (!name || !email || !password || !role) {
      return NextResponse.json({ error: 'Name, email, password, and role are required' }, { status: 400 });
    }

    if (!['Employer', 'JobSeeker'].includes(role)) {
      return NextResponse.json({ error: 'Invalid role. Must be Employer or JobSeeker' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
    }

    // Block signup as admin email
    if (email.toLowerCase() === process.env.ADMIN_EMAIL) {
      return NextResponse.json({ error: 'This email is not allowed' }, { status: 400 });
    }

    await connectDB();

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 409 });
    }

    const hashed = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashed,
      phoneNumber: phoneNumber || '',
      role,
      description: description || '',
      experience: experience || '',
      profession: profession || '',
      companyName: role === 'Employer' ? (companyName || '') : '',
      status: 'Active',
    });

    return NextResponse.json({
      message: 'Account created successfully! You can now log in.',
      userId: user._id.toString(),
    }, { status: 201 });
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
