
'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, User, PlusCircle, Loader2, Copy, Link as LinkIcon } from 'lucide-react';
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { scheduleMeetingAndAlertFounder } from '@/ai/flows/schedule-meeting';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useProject } from '@/context/project-context';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, getDocs, Timestamp, where } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Separator } from '../ui/separator';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter } from '../ui/alert-dialog';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';

const meetingSchema = z.object({
  opportunityId: z.string().min(1, { message: "Please select an opportunity." }),
  title: z.string().min(3, { message: "Title must be at least 3 characters." }),
  date: z.date({ required_error: "A date is required." }),
  time: z.string().min(1, { message: "A time is required." }),
  attendees: z.array(z.object({ name: z.string().min(1, { message: "Attendee name cannot be empty." }) })),
});
type MeetingFormValues = z.infer<typeof meetingSchema>;

type Meeting = {
    id: string;
    opportunityId: string;
    title: string;
    date: Date;
    time: string;
    attendees: string[];
    opportunityName?: string;
};

type AlertInfo = {
    portalUrl?: string;
    founderName?: string;
    meetingTitle: string;
}

export function MeetingScheduler() {
  const [meetings, setMeetings] = React.useState<Meeting[]>([]);
  const [isFetching, setIsFetching] = React.useState(true);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [alertInfo, setAlertInfo] = React.useState<AlertInfo | null>(null);
  const { opportunities, loading: projectsLoading } = useProject();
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
    if (opportunities.length === 0) {
        setIsFetching(false);
        return;
    };
    setIsFetching(true);
    try {
        const opportunityIds = opportunities.map(o => o.id);
        const meetingsQuery = query(collection(db, "meetings"), where("opportunityId", "in", opportunityIds), orderBy("date", "desc"));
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
    if (!projectsLoading) {
        fetchMeetings();
    }
  }, [projectsLoading, fetchMeetings]);

  async function onSubmit(values: MeetingFormValues) {
    setIsSubmitting(true);
    try {
        const result = await scheduleMeetingAndAlertFounder(values);

        setAlertInfo({
            portalUrl: result.portalUrl,
            founderName: result.founderName,
            meetingTitle: values.title,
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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied!", description: "The text has been copied to your clipboard." });
  };

  const emailTemplate = alertInfo?.portalUrl ? `Hi ${alertInfo.founderName || 'Founder'},\n\nI've scheduled a meeting: "${alertInfo.meetingTitle}".\n\nTo help us prepare, please review the outstanding items on your task portal: ${alertInfo.portalUrl}\n\nThanks!` : `Hi ${alertInfo?.founderName || 'Founder'},\n\nI've scheduled a meeting: "${alertInfo?.meetingTitle}". Please be prepared to discuss the project status.\n\nThanks!`;

  const upcomingMeetings = meetings.filter(m => m.date >= new Date()).sort((a,b) => a.date.getTime() - b.date.getTime());
  const pastMeetings = meetings.filter(m => m.date < new Date());

  return (
    <>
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
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="date"
                                render={({ field }) => (
                                    <FormItem className="flex flex-col">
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
                                    <FormItem className="flex flex-col">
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
            <CardTitle className="font-headline">Suggested Updates</CardTitle>
            <CardDescription>A list of your upcoming suggested and confirmed past meetings.</CardDescription>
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
                                        <AvatarFallback title={person}>{person.charAt(0)}</AvatarFallback>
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
                               - </div>
                                <div className="flex-1 space-y-1">
                                    <p className="font-semibold leading-none">{meeting.title}</p>
                                    <p className="text-sm text-muted-foreground">{meeting.opportunityName}</p>
                                    <p className="text-sm text-muted-foreground">{meeting.time}</p>
                                </div>
                                <div className="flex -space-x-2">
                                {meeting.attendees?.map((person, i) => (
                                    <Avatar key={i} className="h-8 w-8 border-2 border-card">
                                        <AvatarFallback title={person}>{person.charAt(0)}</AvatarFallback>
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
    
    <AlertDialog open={!!alertInfo} onOpenChange={(open) => {if (!open) setAlertInfo(null)}}>
        <AlertDialogContent>
            <AlertDialogHeader>
            <AlertDialogTitle>Meeting Scheduled & Founder Alert Ready</AlertDialogTitle>
            <AlertDialogDescription>
                Your meeting has been booked. You can now copy the message below and send it to the founder.
            </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="founder-message">Message Template</Label>
                    <Textarea id="founder-message" readOnly value={emailTemplate} className="h-36" />
                </div>
                {alertInfo?.portalUrl &&
                    <div className="space-y-2">
                        <Label htmlFor="portal-link" className="flex items-center gap-2"><LinkIcon/> Founder Portal Link</Label>
                        <Input id="portal-link" readOnly value={alertInfo.portalUrl} />
                    </div>
                }
            </div>
            <AlertDialogFooter>
                <Button variant="outline" onClick={() => setAlertInfo(null)}>Close</Button>
                <Button onClick={() => copyToClipboard(emailTemplate)}>
                    <Copy className="mr-2 h-4 w-4" /> Copy Message
                </Button>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>

    </>
  );
}
