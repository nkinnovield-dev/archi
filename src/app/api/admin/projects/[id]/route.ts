import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { projects } from '@/data/projects';
import { Project } from '@/types';

// In a real application, you would use a database
const projectsData: Project[] = [...projects];

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  const auth = requireAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await params;
  const project = projectsData.find(p => p.id === id);

  if (!project) {
    return NextResponse.json({ error: 'Project not found' }, { status: 404 });
  }

  return NextResponse.json({ project });
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const auth = requireAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { id } = await params;
    const updatedData: Partial<Project> = await request.json();

    const projectIndex = projectsData.findIndex(p => p.id === id);
    if (projectIndex === -1) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    projectsData[projectIndex] = { ...projectsData[projectIndex], ...updatedData };

    return NextResponse.json({ project: projectsData[projectIndex] });
  } catch {
    return NextResponse.json(
      { error: 'Failed to update project' },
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
  const projectIndex = projectsData.findIndex(p => p.id === id);

  if (projectIndex === -1) {
    return NextResponse.json({ error: 'Project not found' }, { status: 404 });
  }

  projectsData.splice(projectIndex, 1);

  return NextResponse.json({ message: 'Project deleted successfully' });
}