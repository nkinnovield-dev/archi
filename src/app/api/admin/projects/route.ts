import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { projects } from '@/data/projects';
import { Project } from '@/types';

// In a real application, you would use a database
const projectsData: Project[] = [...projects];

export async function GET(request: NextRequest) {
  const auth = requireAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  return NextResponse.json({ projects: projectsData });
}

export async function POST(request: NextRequest) {
  const auth = requireAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const projectData: Omit<Project, 'id'> = await request.json();
    
    const newProject: Project = {
      ...projectData,
      id: Date.now().toString(), // Simple ID generation
    };

    projectsData.push(newProject);

    return NextResponse.json({ project: newProject }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}