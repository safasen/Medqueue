'use client';

import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BellIcon, LogOut } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { DoctorPatientCard } from '@/components/doctorsCard';

interface Case {
  id: string;
  title: string;
  symArray: string[];
  phone: string;
  symptoms: string;
  age: number;
  gender: string;
  status: "QUEUED" | "TRIAGED" | "ASSIGNED" | "COMPLETED";
  triageResult?: string; 
  createdAt: string;
}

interface Notifications {
  id: string,
  title: string
}

export default function DoctorDashboard() {
  const [cases, setCases] = useState<Case[]>([]);
  const [notifications, setNotifications] = useState<Notifications[]>([]);
  const socketRef = useRef<Socket | null>(null)
  const [error, setError] = useState('');

  useEffect(() => {
    // fetch assigned cases
    fetch('http://localhost:3001/cases', {
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => setCases(data))
      .catch(err => {
        setError('Failed to load cases');
        console.error(err);
      });

    if (!socketRef.current) {
      const s = io('http://localhost:3001/notifications', {
        transports: ['websocket'],
        withCredentials: true,
      });

      socketRef.current = s;

      s.on('connect', () => {
        console.log('✅ Socket connected');
      });

      s.on('missed-notifications', (data: Notifications[]) => {
        setNotifications(prev => [...prev, ...data]);
      });

      s.on('case-assigned', (payload: Notifications) => {
        setNotifications(prev => [payload, ...prev]);
      });

    }

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect()
        socketRef.current = null
      }
    }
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

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div className='flex justify-center items-center gap-4'>
          <h1 className="text-2xl font-bold">Doctor Dashboard</h1>
          <LogOut onClick={handleLogOut} className='mr-2 h-4 w-4 cursor-pointer' />
        </div>

        {/* 🔔 Bell icon opens notification sidebar */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">
              <BellIcon className="mr-2 h-4 w-4" />
              Notifications
              {notifications.length > 0 && (
                <span className="ml-2 text-xs bg-red-500 text-white rounded-full px-2">
                  {notifications.length}
                </span>
              )}
            </Button>
          </SheetTrigger>

          <SheetContent side="right" className="w-92 p-4">
            <SheetHeader>
              <SheetTitle>Notifications</SheetTitle>
            </SheetHeader>

            <div className="mt-4 space-y-3 overflow-y-auto max-h-[80vh]">
              {notifications.length === 0 ? (
                <p className="text-sm text-center text-muted-foreground">No new notifications</p>
              ) : (
                notifications.map((n) => (
                  <Card key={n.id}>
                  <CardContent className="">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span>Case:</span>
                      <h3 className="font-semibold text-base text-primary">{n.title}</h3>
                      <span>has been assigned to you</span>
                    </div>
                  </CardContent>
                  </Card>
                ))
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      <div className="grid gap-4">
        {cases.length > 0 ? cases.map((caseItem) => (
          <DoctorPatientCard 
          key={caseItem?.id} 
          id={caseItem?.id} 
          age={caseItem?.age} 
          gender={caseItem?.gender} 
          phoneNumber={caseItem?.phone} 
          detailedDescription={caseItem?.symptoms} 
          symptoms={caseItem?.symArray} 
          title={caseItem?.title} 
          status={caseItem?.status} 
          createdAt={caseItem?.createdAt} 
          urgency={JSON.parse(caseItem?.triageResult || "").Urgency || ""} />
        )): 
        <p className='flex justify-center items-center h-96'>No cases assigned</p>}
      </div>
    </div>
  );
}
