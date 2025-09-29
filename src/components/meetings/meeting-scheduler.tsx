
'use client';

import * as React from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, User } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { getMeetings, getOpportunities } from '@/lib/data';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

const allMeetings = getMeetings();
const opportunities = getOpportunities();

export function MeetingScheduler() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [selectedOpportunityId, setSelectedOpportunityId] = React.useState<string | null>(null);

  const filteredMeetings = allMeetings.filter(meeting => 
    !selectedOpportunityId || meeting.opportunityId === selectedOpportunityId
  );

  const meetingsOnSelectedDate = filteredMeetings.filter(
    (meeting) =>
      date &&
      format(meeting.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
  );
  
  const selectedOpportunityName = opportunities.find(o => o.id === selectedOpportunityId)?.name || 'All Projects';

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1 space-y-8">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Filter & Schedule</CardTitle>
                <CardDescription>Select an opportunity and date.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="opportunity-select">Opportunity</Label>
                  <Select onValueChange={(value) => setSelectedOpportunityId(value === 'all' ? null : value)}>
                    <SelectTrigger id="opportunity-select">
                      <SelectValue placeholder="Select an opportunity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Opportunities</SelectItem>
                      {opportunities.map((opp) => (
                        <SelectItem key={opp.id} value={opp.id}>
                          {opp.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-center">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border"
                        modifiers={{
                            hasMeeting: filteredMeetings.map(m => m.date)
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
              Meetings for {selectedOpportunityName} on {date ? format(date, 'PPP') : '...'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {meetingsOnSelectedDate.length > 0 ? (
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
