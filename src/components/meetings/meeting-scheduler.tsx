
'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, User } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useProject } from '@/context/project-context';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

type Meeting = {
    id: string;
    opportunityId: string;
    title: string;
    date: Date;
    time: string;
    with: string[];
};

export function MeetingScheduler() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [meetings, setMeetings] = React.useState<Meeting[]>([]);
  const [isFetching, setIsFetching] = React.useState(true);
  const { selectedProjectId, selectedProject } = useProject();
  const { toast } = useToast();

  React.useEffect(() => {
    const fetchMeetings = async () => {
        setIsFetching(true);
        try {
            const meetingsQuery = selectedProjectId && selectedProjectId !== 'all' 
                ? query(collection(db, "meetings"), where('opportunityId', '==', selectedProjectId))
                : collection(db, "meetings");

            const querySnapshot = await getDocs(meetingsQuery);
            const meetingsData = querySnapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: doc.id,
                    ...data,
                    date: (data.date as Timestamp).toDate()
                } as Meeting;
            });
            setMeetings(meetingsData);
        } catch (error) {
            console.error("Error fetching meetings:", error);
            toast({ variant: 'destructive', title: 'Error', description: 'Could not load meetings.' });
        } finally {
            setIsFetching(false);
        }
    };
    fetchMeetings();
  }, [selectedProjectId, toast]);

  const meetingsOnSelectedDate = meetings.filter(
    (meeting) =>
      date &&
      format(meeting.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
  );

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1 space-y-8">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Select a Date</CardTitle>
                <CardDescription>View meetings for the selected day.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex justify-center">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border"
                        modifiers={{
                            hasMeeting: meetings.map(m => m.date)
                        }}
                        modifiersStyles={{
                            hasMeeting: {
                                border: '2px solid hsl(var(--primary))',
                                borderRadius: 'var(--radius)',
                            }
                        }}
                    />
                </div>
            </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">
              Meetings for {selectedProject?.name || 'All Projects'} on {date ? format(date, 'PPP') : '...'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isFetching ? (
                <div className="flex justify-center items-center h-48">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : meetingsOnSelectedDate.length > 0 ? (
              <div className="space-y-4">
                {meetingsOnSelectedDate.map((meeting) => (
                  <div key={meeting.id} className="flex items-center space-x-4 rounded-md border p-4">
                    <div className="flex h-12 w-12 flex-col items-center justify-center rounded-md bg-primary text-primary-foreground">
                      <span className="text-sm font-medium">{format(meeting.date, 'MMM')}</span>
                      <span className="text-lg font-bold">{format(meeting.date, 'd')}</span>
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">{meeting.title}</p>
                      <p className="text-sm text-muted-foreground">{meeting.time}</p>
                    </div>
                    <div className="flex -space-x-2">
                        <TooltipProvider>
                        {meeting.with.map((person, i) => (
                            <Tooltip key={i}>
                                <TooltipTrigger asChild>
                                    <Avatar className="h-8 w-8 border-2 border-card">
                                        <AvatarFallback>{person.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{person}</p>
                                </TooltipContent>
                            </Tooltip>
                        ))}
                        </TooltipProvider>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-12">
                <CalendarIcon className="mx-auto h-12 w-12" />
                <p className="mt-4">No meetings scheduled for this day.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
