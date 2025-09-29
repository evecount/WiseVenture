import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Briefcase, Lightbulb, Users, FileText } from 'lucide-react';
import Link from 'next/link';

export default function ProductHomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <Link href="/investor" className="flex items-center justify-center" prefetch={false}>
          <AreaChart className="h-6 w-6 text-primary" />
          <span className="ml-2 font-semibold font-headline">Investor's Dash</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
           <Button asChild variant="ghost">
            <Link href="/">Investor Portal Example</Link>
          </Button>
          <Button asChild>
            <Link href="#contact">Get Your Own</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 text-center">
            <div className="max-w-3xl mx-auto space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
                The Operating System for the Modern Angel Investor
              </h1>
              <p className="text-muted-foreground md:text-xl">
                Investor's Dash is a personalized platform for angel investors to launch their own ventures, partner with exceptional operators, and manage deal flow—all in one place.
              </p>
              <Button size="lg" asChild>
                <Link href="#contact">Request Your Dashboard</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col items-start space-y-2">
                <Lightbulb className="h-10 w-10 text-primary" />
                <h3 className="text-xl font-bold font-headline">Launch Your Ideas</h3>
                <p className="text-muted-foreground">
                  Transform your venture concepts into structured opportunities and find the right operators to build them.
                </p>
              </div>
              <div className="flex flex-col items-start space-y-2">
                <Users className="h-10 w-10 text-primary" />
                <h3 className="text-xl font-bold font-headline">Source Top Talent</h3>
                <p className="text-muted-foreground">
                  Create a personal landing page to attract and vet exceptional founders and operators for your projects.
                </p>
              </div>
              <div className="flex flex-col items-start space-y-2">
                <Briefcase className="h-10 w-10 text-primary" />
                <h3 className="text-xl font-bold font-headline">Manage Deal Flow</h3>
                <p className="text-muted-foreground">
                  Receive and review business plans from founders who want to partner with your specific expertise and mandate.
                </p>
              </div>
              <div className="flex flex-col items-start space-y-2">
                <AreaChart className="h-10 w-10 text-primary" />
                <h3 className="text-xl font-bold font-headline">Track Performance</h3>
                <p className="text-muted-foreground">
                  Monitor key metrics for your portfolio companies and your own ventures with a clean, intuitive dashboard.
                </p>
              </div>
               <div className="flex flex-col items-start space-y-2">
                <FileText className="h-10 w-10 text-primary" />
                <h3 className="text-xl font-bold font-headline">Centralize Documents</h3>
                <p className="text-muted-foreground">
                    Use AI to summarize pitch decks, financial models, and other critical documents in seconds.
                </p>
              </div>
               <div className="flex flex-col items-start space-y-2">
                <Briefcase className="h-10 w-10 text-primary" />
                <h3 className="text-xl font-bold font-headline">Streamline Operations</h3>
                <p className="text-muted-foreground">
                    Manage tasks and meetings for each opportunity, ensuring accountability and a clear audit trail.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="max-w-xl mx-auto text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                Get Your Own Investor's Dash
              </h2>
              <p className="mt-4 text-muted-foreground">
                Ready to have your own personalized venture platform? Contact us to get started.
              </p>
              <div className="mt-6">
                <Button size="lg">Contact Us</Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-muted p-6 md:py-8 w-full">
        <div className="container mx-auto flex items-center justify-center text-sm text-muted-foreground">
          <p>&copy; 2024 Investor's Dash. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
