import { MeetingScheduler } from '@/components/meetings/meeting-scheduler';

export default function MeetingsPage() {
    return (
        <div>
            <header className="mb-8">
                <h1 className="text-3xl font-bold font-headline">Meeting Scheduler</h1>
                <p className="text-muted-foreground">
                    Schedule and manage meetings with your venture founders.
                </p>
            </header>
            <MeetingScheduler />
        </div>
    );
}
