
'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, User, PlusCircle, Loader2 } from 'lucide-react';
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useProject } from '@/context/project-context';
import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, Timestamp, addDoc, orderBy } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Separator } from '../ui/separator';

const meetingSchema = z.object({
  opportunityId: z.string().min(1, "Please select an opportunity."),
  title: z.string().min(3, "Please enter a meeting title."),
  date: z.date({ required_error: "A date is required."}),
  time: z.string().min(1, "Please enter a time."),
  attendees: z.array(z.object({ name: z.string().min(1, "Attendee name cannot be empty.")})),
});

type MeetingFormValues = z.infer<typeof meetingSchema>;

type Meeting = {
    id: string;
    opportunityId: string;
    title: string;
    date: Date;
    time: string;
    attendees: {name: string}[];
    opportunityName?: string;
};

export function MeetingScheduler() {
  const [meetings, setMeetings] = React.useState<Meeting[]>([]);
  const [isFetching, setIsFetching] = React.useState(true);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const { opportunities } = useProject();
  const { toast } = useToast();

  const form = useForm<MeetingFormValues>({
    resolver: zodResolver(meetingSchema),
    defaultValues: {
        opportunityId: "",
        title: "",
        date: undefined,
        time: "",
        attendees: [{ name: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "attendees",
  });

  const fetchMeetings = React.useCallback(async () => {
    setIsFetching(true);
    try {
        const meetingsQuery = query(collection(db, "meetings"), orderBy("date", "desc"));
        const querySnapshot = await getDocs(meetingsQuery);
        
        const oppsMap = new Map(opportunities.map(o => [o.id, o.name]));

        const meetingsData = querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                date: (data.date as Timestamp).toDate(),
                opportunityName: oppsMap.get(data.opportunityId) || 'Unknown Opportunity'
            } as Meeting;
        });
        setMeetings(meetingsData);
    } catch (error) {
        console.error("Error fetching meetings:", error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not load meetings.' });
    } finally {
        setIsFetching(false);
    }
  }, [toast, opportunities]);


  React.useEffect(() => {
    if (opportunities.length > 0) {
        fetchMeetings();
    }
  }, [opportunities, fetchMeetings]);

  async function onSubmit(values: MeetingFormValues) {
    setIsSubmitting(true);
    try {
        await addDoc(collection(db, 'meetings'), {
            opportunityId: values.opportunityId,
            title: values.title,
            date: values.date,
            time: values.time,
            with: values.attendees.map(a => a.name), // Store as array of strings
        });
        toast({ title: 'Success', description: 'Meeting scheduled successfully.'});
        form.reset();
        form.setValue("attendees", [{ name: "" }]);
        fetchMeetings(); // Refresh the list
    } catch (error) {
        console.error("Error scheduling meeting:", error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not schedule the meeting.'});
    } finally {
        setIsSubmitting(false);
    }
  }
  
  const upcomingMeetings = meetings.filter(m => m.date >= new Date()).sort((a,b) => a.date.getTime() - b.date.getTime());
  const pastMeetings = meetings.filter(m => m.date < new Date());

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1 space-y-8">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Schedule a Meeting</CardTitle>
                <CardDescription>Fill out the form to add a new meeting.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                         <FormField
                            control={form.control}
                            name="opportunityId"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Opportunity</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select an opportunity" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    {opportunities.map(opp => <SelectItem key={opp.id} value={opp.id}>{opp.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Meeting Title</FormLabel>
                                    <FormControl><Input placeholder="e.g., Q3 Strategy Review" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex gap-4">
                            <FormField
                                control={form.control}
                                name="date"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col flex-1">
                                    <FormLabel>Date</FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")}>
                                            {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                            </Button>
                                        </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                        <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="time"
                                render={({ field }) => (
                                    <FormItem className="flex-1">
                                        <FormLabel>Time</FormLabel>
                                        <FormControl><Input type="time" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div>
                            {fields.map((field, index) => (
                                <FormField
                                key={field.id}
                                control={form.control}
                                name={`attendees.${index}.name`}
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className={cn(index !== 0 && "sr-only")}>Attendees</FormLabel>
                                        <FormControl>
                                            <div className="flex items-center gap-2">
                                                <Input {...field} placeholder="Attendee name" />
                                                {index > 0 && <Button type="button" variant="outline" size="sm" onClick={() => remove(index)}>Remove</Button>}
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                                />
                            ))}
                             <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => append({ name: "" })}><PlusCircle className="mr-2 h-4 w-4" /> Add Attendee</Button>
                        </div>
                        
                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                            {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Scheduling...</> : "Schedule Meeting"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Scheduled Meetings</CardTitle>
            <CardDescription>A list of your upcoming and past meetings.</CardDescription>
          </CardHeader>
          <CardContent>
            {isFetching ? (
                <div className="flex justify-center items-center h-48">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : (
              <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-semibold mb-4">Upcoming</h3>
                    {upcomingMeetings.length > 0 ? (
                        <div className="space-y-4">
                            {upcomingMeetings.map((meeting) => (
                            <div key={meeting.id} className="flex items-start space-x-4 rounded-md border p-4">
                                <div className="flex h-12 w-12 flex-col items-center justify-center rounded-md bg-primary text-primary-foreground">
                                <span className="text-sm font-medium">{format(meeting.date, 'MMM')}</span>
                                <span className="text-lg font-bold">{format(meeting.date, 'd')}</span>
                                </div>
                                <div className="flex-1 space-y-1">
                                    <p className="font-semibold leading-none">{meeting.title}</p>
                                    <p className="text-sm text-muted-foreground">{meeting.opportunityName}</p>
                                    <p className="text-sm text-muted-foreground">{meeting.time}</p>
                                </div>
                                <div className="flex -space-x-2">
                                {meeting.attendees?.map((person, i) => (
                                    <Avatar key={i} className="h-8 w-8 border-2 border-card">
                                        <AvatarFallback title={person.name}>{person.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                ))}
                                </div>
                            </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">No upcoming meetings.</p>
                    )}
                </div>

                <Separator />

                 <div>
                    <h3 className="text-lg font-semibold mb-4">Past</h3>
                    {pastMeetings.length > 0 ? (
                        <div className="space-y-4">
                            {pastMeetings.map((meeting) => (
                            <div key={meeting.id} className="flex items-start space-x-4 rounded-md border p-4 opacity-60">
                                <div className="flex h-12 w-12 flex-col items-center justify-center rounded-md bg-muted text-muted-foreground">
                                <span className="text-sm font-medium">{format(meeting.date, 'MMM')}</span>
                                <span className="text-lg font-bold">{format(meeting.date, 'd')}</span>
                                </div>
                                <div className="flex-1 space-y-1">
                                    <p className="font-semibold leading-none">{meeting.title}</p>
                                    <p className="text-sm text-muted-foreground">{meeting.opportunityName}</p>
                                    <p className="text-sm text-muted-foreground">{meeting.time}</p>
                                </div>
                                <div className="flex -space-x-2">
                                {meeting.attendees?.map((person, i) => (
                                    <Avatar key={i} className="h-8 w-8 border-2 border-card">
                                        <AvatarFallback title={person.name}>{person.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                ))}
                                </div>
                            </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">No past meetings.</p>
                    )}
                </div>

              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
