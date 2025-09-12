'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import TeamForm from '@/components/admin/TeamForm';
import { TeamMember } from '@/types';

export default function EditTeamMember() {
  const params = useParams();
  const [member, setMember] = useState<TeamMember | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const response = await fetch(`/api/admin/team/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setMember(data.member);
        }
      } catch (error) {
        console.error('Failed to fetch team member:', error);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchMember();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-architect-accent"></div>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="text-center py-12">
        <p className="text-architect-gray-500">Team member not found.</p>
      </div>
    );
  }

  return <TeamForm member={member} isEditing={true} />;
}