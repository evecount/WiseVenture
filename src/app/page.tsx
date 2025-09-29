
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
import { Separator } from '@/components/ui/separator';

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
    <div className="flex flex-col min-h-screen bg-background">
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
        <section className="w-full py-20 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 text-center">
            <div className="flex flex-col items-center space-y-6">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
                    The OS for Angel Investors
                </h1>
                <p className="max-w-[700px] text-muted-foreground md:text-xl">
                  A private, decentralized cloud service for the modern angel. I partner with exceptional operators to build great companies and fund visionary founders. Let's build the future together.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <Button size="lg" asChild>
                      <Link href="/workbook">I'm a Founder with an Idea</Link>
                    </Button>
                    <Dialog open={isOperatorDialogOpen} onOpenChange={setIsOperatorDialogOpen}>
                        <DialogTrigger asChild>
                           <Button size="lg" variant="secondary">I'm an Operator Looking for a Role</Button>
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
                </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-16 lg:py-20 bg-muted">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <p className="text-sm font-semibold tracking-wide uppercase text-muted-foreground">Powering the next generation of startups</p>
                </div>
                <div className="mx-auto grid max-w-5xl grid-cols-2 items-center gap-6 py-8 sm:grid-cols-3 md:grid-cols-6">
                    <Image src="https://picsum.photos/seed/1/140/70" alt="Logo" width={140} height={70} className="aspect-[2/1] overflow-hidden rounded-lg object-contain object-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" data-ai-hint="logo" />
                    <Image src="https://picsum.photos/seed/2/140/70" alt="Logo" width={140} height={70} className="aspect-[2/1] overflow-hidden rounded-lg object-contain object-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" data-ai-hint="logo" />
                    <Image src="https://picsum.photos/seed/3/140/70" alt="Logo" width={140} height={70} className="aspect-[2/1] overflow-hidden rounded-lg object-contain object-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" data-ai-hint="logo" />
                    <Image src="https://picsum.photos/seed/4/140/70" alt="Logo" width={140} height={70} className="aspect-[2/1] overflow-hidden rounded-lg object-contain object-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" data-ai-hint="logo" />
                    <Image src="https://picsum.photos/seed/5/140/70" alt="Logo" width={140} height={70} className="aspect-[2/1] overflow-hidden rounded-lg object-contain object-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" data-ai-hint="logo" />
                    <Image src="https://picsum.photos/seed/6/140/70" alt="Logo" width={140} height={70} className="aspect-[2/1] overflow-hidden rounded-lg object-contain object-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" data-ai-hint="logo" />
                </div>
            </div>
        </section>

      </main>
      <footer className="bg-background py-8 border-t">
        <div className="container px-4 md:px-6 text-center">
             <div className="flex flex-col items-center justify-center space-y-4">
                <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl font-headline">
                    Get Your Own Investor's Dash
                </h2>
                <p className="max-w-3xl mx-auto text-muted-foreground md:text-lg">
                   Ready to have your own personalized venture platform? Contact us to get started.
                </p>
                <div className="mt-2">
                    <Button asChild>
                        <Link href="mailto:hello@example.com?subject=Inquiry: Get Your Own Investor's Dash">Contact Us</Link>
                    </Button>
                </div>
            </div>
            <Separator className="my-6" />
            <p className="text-xs text-muted-foreground">&copy; 2024 Investor's Dash. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );

    

    

    