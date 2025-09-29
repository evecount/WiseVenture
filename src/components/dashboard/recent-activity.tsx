
'use client';
import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, orderBy, limit, Timestamp } from 'firebase/firestore';
import { formatDistanceToNow } from 'date-fns';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Activity = {
  id: string;
  name: string;
  description: string;
  time: string;
  opportunityName?: string;
};

export function RecentActivity() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchRecentActivity = async () => {
      setIsLoading(true);
      try {
        // Fetch opportunities to map IDs to names
        const oppsSnapshot = await getDocs(collection(db, "opportunities"));
        const oppsMap = new Map(oppsSnapshot.docs.map(doc => [doc.id, doc.data().name]));

        // Fetch recent documents
        const docsQuery = query(collection(db, "documents"), orderBy("uploadedAt", "desc"), limit(4));
        const docsSnapshot = await getDocs(docsQuery);

        const fetchedActivities = docsSnapshot.docs.map(doc => {
          const data = doc.data();
          const opportunityName = oppsMap.get(data.opportunityId) || 'Unknown Project';
          return {
            id: doc.id,
            name: opportunityName,
            description: `uploaded "${data.name}"`,
            time: formatDistanceToNow((data.uploadedAt as Timestamp).toDate(), { addSuffix: true }),
          };
        });
        setActivities(fetchedActivities);

      } catch (error) {
        console.error("Error fetching recent activity:", error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not load recent activities.' });
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecentActivity();
  }, [toast]);
  
  if (isLoading) {
      return (
          <div className="flex justify-center items-center h-24">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
      );
  }

  if (activities.length === 0) {
    return <p className="text-sm text-muted-foreground text-center py-4">No recent activity.</p>;
  }

  return (
    <div className="space-y-4">
      {activities.map((activity, index) => (
        <div key={index} className="flex items-center gap-4">
          <Avatar className="h-9 w-9">
            <AvatarImage src={`https://picsum.photos/seed/${activity.name}/40/40`} data-ai-hint="logo abstract" />
            <AvatarFallback>{activity.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium leading-none">
              {activity.name}
            </p>
            <p className="text-sm text-muted-foreground">
              {activity.description}
            </p>
          </div>
          <div className="text-sm text-muted-foreground">{activity.time}</div>
        </div>
      ))}
    </div>
  );
}
