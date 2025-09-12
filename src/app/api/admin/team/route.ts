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

export async function GET(request: NextRequest) {
  const auth = requireAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  return NextResponse.json({ team: teamData });
}

export async function POST(request: NextRequest) {
  const auth = requireAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const memberData: Omit<TeamMember, 'id'> = await request.json();
    
    const newMember: TeamMember = {
      ...memberData,
      id: Date.now().toString(),
    };

    teamData.push(newMember);

    return NextResponse.json({ member: newMember }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Failed to create team member' },
      { status: 500 }
    );
  }
}