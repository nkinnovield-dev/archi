import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { TeamMember } from '@/types';

// In a real application, you would use a database
const teamData: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Principal Architect',
    bio: 'Sarah leads our design vision with over 15 years of experience in sustainable architecture.',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b812e672?w=400&h=400&fit=crop&crop=face',
    email: 'sarah@archi-portfolio.com'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Senior Designer',
    bio: 'Michael specializes in residential and commercial projects with a focus on innovative solutions.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    email: 'michael@archi-portfolio.com'
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Project Manager',
    bio: 'Elena ensures seamless project delivery and client satisfaction throughout the design process.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    email: 'elena@archi-portfolio.com'
  }
];

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  const auth = requireAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await params;
  const member = teamData.find(m => m.id === id);

  if (!member) {
    return NextResponse.json({ error: 'Team member not found' }, { status: 404 });
  }

  return NextResponse.json({ member });
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const auth = requireAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { id } = await params;
    const updatedData: Partial<TeamMember> = await request.json();

    const memberIndex = teamData.findIndex(m => m.id === id);
    if (memberIndex === -1) {
      return NextResponse.json({ error: 'Team member not found' }, { status: 404 });
    }

    teamData[memberIndex] = { ...teamData[memberIndex], ...updatedData };

    return NextResponse.json({ member: teamData[memberIndex] });
  } catch {
    return NextResponse.json(
      { error: 'Failed to update team member' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const auth = requireAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await params;
  const memberIndex = teamData.findIndex(m => m.id === id);

  if (memberIndex === -1) {
    return NextResponse.json({ error: 'Team member not found' }, { status: 404 });
  }

  teamData.splice(memberIndex, 1);

  return NextResponse.json({ message: 'Team member deleted successfully' });
}