
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Briefcase, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';

type UserProfile = {
  name: string;
  title: string;
  mandate: string;
  avatarUrl?: string;
}

export default function InvestorLandingPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      const docRef = doc(db, "settings", "user-profile");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProfile(docSnap.data() as UserProfile);
      } else {
        // Set default profile if none exists
        setProfile({
          name: "Your Name",
          title: "Angel Investor & Venture Builder",
          mandate: "I invest in early-stage (pre-seed/seed) companies in [Your Industry] with a focus on [Your Focus Areas]. I prefer businesses with a clear path to profitability and a strong founding team. My typical check size is between $X and $Y.",
          avatarUrl: ""
        })
      }
      setIsLoading(false);
    };
    fetchProfile();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <AreaChart className="h-6 w-6" />
          <span className="ml-2 font-semibold font-headline">{profile?.name ? `${profile.name}'s Dash` : "Investor's Dash"}</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Button asChild variant="ghost">
            <Link href="/dashboard">Enter Dashboard</Link>
          </Button>
           <Button asChild>
            <Link href="/investor">Get Your Own</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col items-center justify-center space-y-4 text-center lg:text-left lg:items-start">
                  {isLoading ? (
                    <Skeleton className="h-32 w-32 rounded-full" />
                  ) : profile?.avatarUrl ? (
                    <Image
                      src={profile.avatarUrl}
                      alt={profile.name}
                      width={128}
                      height={128}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-32 w-32 rounded-full bg-muted flex items-center justify-center">
                      <span className="text-4xl text-muted-foreground">{profile?.name?.charAt(0) || 'A'}</span>
                    </div>
                  )}
                  <div className="space-y-2">
                    {isLoading ? (
                      <>
                        <Skeleton className="h-10 w-64" />
                        <Skeleton className="h-6 w-48" />
                        <Skeleton className="h-16 w-full max-w-[600px]" />
                      </>
                    ) : (
                      <>
                        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                          {profile?.name || 'Your Name'}
                        </h1>
                        <p className="text-primary font-semibold">{profile?.title || 'Angel Investor & Venture Builder'}</p>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl">
                          I partner with exceptional operators to build great companies and fund visionary founders. Let's build the future together.
                        </p>
                      </>
                    )}
                  </div>
              </div>
              <div className="flex flex-col gap-4">
                <Card>
                  <CardHeader>
                    <Lightbulb className="h-8 w-8 text-primary mb-2" />
                    <CardTitle className="font-headline">Have a Business Idea?</CardTitle>
                    <CardDescription>
                      You're looking for an angel investor. Connect with me to build and scale your next big venture.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full" asChild>
                      <Link href="/resource">Submit Your Business Plan</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <Briefcase className="h-8 w-8 text-primary mb-2" />
                    <CardTitle className="font-headline">Are You an Operator?</CardTitle>
                    <CardDescription>
                      Ready for your next challenge? Browse vetted venture ideas and apply to lead a new project.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full" asChild>
                       <Link href="/resource">Submit Your Profile</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-muted py-12">
        <div className="container px-4 md:px-6 text-center">
            <h2 className="text-2xl font-bold tracking-tighter sm:text-4xl font-headline">
                A New Venture Model
            </h2>
            <p className="max-w-3xl mx-auto text-muted-foreground md:text-lg mt-2">
                A dedicated platform for a single angel investor to launch their own ventures and partner with exceptional founders and operators.
            </p>
            <div className="mt-8">
                <Button variant="link" asChild>
                    <Link href="/investor">Get Your Own Investor's Dash</Link>
                </Button>
                <p className="text-xs text-muted-foreground mt-2">&copy; 2024 Investor's Dash. All rights reserved.</p>
            </div>
        </div>
      </footer>
    </div>
  );
}
