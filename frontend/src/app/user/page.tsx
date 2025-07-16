'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LogOut, PlusIcon } from 'lucide-react';
import { PatientCaseCard } from '@/components/paptientCard';

type Case = {
  id: string;
  title: string;
  age: number;
  gender: string;
  triageResult?: string;
  phone: string;
  status: 'QUEUED' | 'ASSIGNED' | 'TRIAGED';
  createdAt: string
  symArray?: string[]
  doctor?: {
    name: string;
    speciality: string
    avatar?: string
  };
};

export default function PatientDashboard() {
  const [cases, setCases] = useState<Case[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/cases/me', {
      credentials: 'include',
    })
      .then((res) => res.json())
      .then((data) => {
        setCases(data);
        setLoading(false);
      });
  }, []);

  const handleLogOut = async () => {
    const res = await fetch('http://localhost:3001/auth/logout', {
      method: 'POST',
      credentials: 'include', 
    });
  
    if (res.ok) {
      
      window.location.href = '/login';
    } else {
      console.error('Logout failed');
    }

  }

  if (loading) return <div className="p-6">Loading your cases...</div>;

  return (
    <div className="p-6">
        <div className='flex justify-between items-center mb-6'>
          <div className='flex justify-center items-center gap-4 mb-6'>
            <h1 className="text-2xl font-bold">My Submitted Cases</h1>
            <LogOut onClick={handleLogOut} className="h-4 w-4 cursor-pointer" />
          </div>
            <Link href="/case-submit">
                <Button>
                    <PlusIcon className="mr-2 h-4 w-4" />
                    Create Case
                </Button>
            </Link>
        </div>
      {cases.length === 0 ? (
        <p>No cases submitted yet.</p>
      ) : 
        cases.map(caseItem => (
          <PatientCaseCard
            key={caseItem.id}
            id={caseItem.id}
            age={caseItem.age}
            title={caseItem.title}
            doctorAssigned={caseItem.doctor}
            gender={caseItem.gender}
            status={caseItem.status}
            urgency={JSON.parse(caseItem.triageResult || "").Urgency || ""}
            symArray={caseItem.symArray}
            createdAt={caseItem.createdAt}
            // ...other props as needed
          />
        ))
      }
    </div>
  );
}
