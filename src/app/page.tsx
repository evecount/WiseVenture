
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Briefcase, Lightbulb, Lock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { doc, getDoc, addDoc, collection } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';

type UserProfile = {
  name: string;
  title: string;
  mandate: string;
  avatarUrl?: string;
}

const operatorSchema = z.object({
    name: z.string().min(1, 'Name is required.'),
    email: z.string().email('Invalid email address.'),
    phone: z.string().min(1, 'Phone number is required.'),
    linkedin: z.string().url('Please enter a valid LinkedIn URL.'),
    pitch: z.string().min(20, 'Please provide a brief pitch (min. 20 characters).')
});

type OperatorFormValues = z.infer<typeof operatorSchema>;

export default function InvestorLandingPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOperatorDialogOpen, setIsOperatorDialogOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<OperatorFormValues>({
    resolver: zodResolver(operatorSchema),
    defaultValues: { name: '', email: '', phone: '', linkedin: '', pitch: '' }
  });

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      const docRef = doc(db, "settings", "user-profile");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProfile(docSnap.data() as UserProfile);
      } else {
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

  const onOperatorSubmit = async (values: OperatorFormValues) => {
    setIsSubmitting(true);
    try {
        await addDoc(collection(db, 'submissions'), {
            name: values.name,
            email: values.email,
            phone: values.phone,
            linkedin: values.linkedin,
            pitch: values.pitch,
            companyName: `${values.name}'s Operator Profile`,
            submittedAt: new Date(),
            type: 'operator-pitch'
        });
        toast({ title: 'Success', description: 'Your profile has been submitted.' });
        form.reset();
        setIsOperatorDialogOpen(false);
    } catch (error) {
        console.error('Error submitting operator profile:', error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not submit your profile. Please try again.' });
    } finally {
        setIsSubmitting(false);
    }
  }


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
            <Link href="mailto:hello@example.com?subject=Inquiry:%20Get%20Your%20Own%20Investor's%20Dash">Get Your Own</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-16 lg:py-20 bg-background">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px] items-center">
              <div className="flex flex-col justify-center space-y-4 text-center lg:text-left">
                  {isLoading ? (
                    <Skeleton className="h-32 w-32 rounded-full mx-auto lg:mx-0" />
                  ) : profile?.avatarUrl ? (
                    <div className="h-32 w-32 rounded-full bg-muted flex items-center justify-center overflow-hidden mx-auto lg:mx-0">
                        <Image
                            src={profile.avatarUrl}
                            alt={profile.name}
                            width={128}
                            height={128}
                            className="object-cover h-full w-full"
                        />
                    </div>
                  ) : (
                    <div className="h-32 w-32 rounded-full bg-muted flex items-center justify-center mx-auto lg:mx-0">
                      <span className="text-4xl text-muted-foreground">{profile?.name?.charAt(0) || 'A'}</span>
                    </div>
                  )}
                  <div className="space-y-2">
                    {isLoading ? (
                      <>
                        <Skeleton className="h-10 w-64 mx-auto lg:mx-0" />
                        <Skeleton className="h-6 w-48 mx-auto lg:mx-0" />
                        <Skeleton className="h-16 w-full max-w-[600px] mx-auto lg:mx-0" />
                      </>
                    ) : (
                      <>
                        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                          {profile?.name || 'Your Name'}
                        </h1>
                        <p className="text-primary font-semibold">{profile?.title || 'Angel Investor & Venture Builder'}</p>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl mx-auto lg:mx-0">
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
                      <Link href="/workbook">Submit Your Business Plan</Link>
                    </Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <Briefcase className="h-8 w-8 text-primary mb-2" />
                    <CardTitle className="font-headline">Are You an Operator?</CardTitle>
                    <CardDescription>
                      Ready for your next challenge? Submit your profile to be considered for pre-vetted venture ideas.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Dialog open={isOperatorDialogOpen} onOpenChange={setIsOperatorDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="w-full">Submit Your Profile</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Submit Operator Profile</DialogTitle>
                                <DialogDescription>
                                    Submit your details to be considered for a leading role in a new venture.
                                </DialogDescription>
                            </DialogHeader>
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onOperatorSubmit)} className="space-y-4">
                                    <FormField control={form.control} name="name" render={({ field }) => (
                                        <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="email" render={({ field }) => (
                                        <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                     <FormField control={form.control} name="phone" render={({ field }) => (
                                        <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input type="tel" {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="linkedin" render={({ field }) => (
                                        <FormItem><FormLabel>LinkedIn URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <FormField control={form.control} name="pitch" render={({ field }) => (
                                        <FormItem><FormLabel>Elevator Pitch</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                                    )} />
                                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                                        {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                                        Submit Profile
                                    </Button>
                                </form>
                            </Form>
                        </DialogContent>
                    </Dialog>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-16 bg-muted">
            <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
                <div className="space-y-3">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                    The OS for Angel Investors
                </h2>
                <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    A private, decentralized cloud service for the modern angel. Stop managing spreadsheets and start mentoring founders.
                </p>
                </div>
            </div>
        </section>

        <section className="w-full py-12 md:py-16">
          <div className="container px-4 md:px-6">
             <div className="mx-auto grid max-w-5xl items-center gap-6 lg:grid-cols-2 lg:gap-12">
                <div className="flex flex-col justify-center space-y-4">
                    <div className="space-y-2">
                        <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-semibold">Decentralized Collaboration</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Secure Founder Portals. Zero Overhead.</h2>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Generate unique, secure links for each founder. They get a private portal to update task progress, and you get real-time updates on your dashboard. No logins to manage. No complex permissions. Just seamless, secure collaboration.
                        </p>
                    </div>
                </div>
                <div className="flex items-center justify-center">
                    <Card className="p-8 bg-background shadow-lg">
                        <Lock className="h-24 w-24 text-primary" />
                    </Card>
                </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-muted py-8">
        <div className="container px-4 md:px-6 text-center">
            <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl font-headline">
                Get Your Own Investor's Dash
            </h2>
            <p className="max-w-3xl mx-auto text-muted-foreground md:text-lg mt-2">
               Ready to have your own personalized venture platform? Contact us to get started.
            </p>
            <div className="mt-6">
                <Button asChild>
                    <Link href="mailto:hello@example.com?subject=Inquiry: Get Your Own Investor's Dash">Contact Us</Link>
                </Button>
                <p className="text-xs text-muted-foreground mt-4">&copy; 2024 Investor's Dash. All rights reserved.</p>
            </div>
        </div>
      </footer>
    </div>
  );

    