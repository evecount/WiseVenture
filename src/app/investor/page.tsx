
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Briefcase, Lightbulb, Users, FileText, Lock } from 'lucide-react';
import Link from 'next/link';

export default function InvestorHomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <Link href="/investor" className="flex items-center justify-center" prefetch={false}>
          <AreaChart className="h-6 w-6 text-primary" />
          <span className="ml-2 font-semibold font-headline">Investor's Dash</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
           <Button asChild variant="ghost">
            <Link href="/">Founder Portal Example</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Log In</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 text-center">
            <div className="max-w-3xl mx-auto space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
                The OS for Angel Investors
              </h1>
              <p className="text-muted-foreground md:text-xl">
                A private, decentralized cloud service for the modern angel. Stop managing spreadsheets and start mentoring founders. Launch your own ventures, partner with operators, and manage deal flow—all from one place.
              </p>
              <Button size="lg" asChild>
                <Link href="/#contact">Request Your Dashboard</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
             <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
                <div className="flex flex-col justify-center space-y-4">
                    <div className="space-y-2">
                        <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-semibold">Decentralized Collaboration</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Secure Founder Portals. Zero Overhead.</h2>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Generate unique, secure links for each founder. They get a private portal to update task progress, and you get real-time updates on your dashboard. No logins to manage. No complex permissions. Just seamless, secure collaboration that respects your privacy.
                        </p>
                    </div>
                </div>
                <div className="flex items-center justify-center">
                    <Card className="p-8 bg-background">
                        <Lock className="h-24 w-24 text-primary" />
                    </Card>
                </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
                 <div className="flex items-center justify-center">
                    <Card className="p-8 bg-background">
                        <Briefcase className="h-24 w-24 text-primary" />
                    </Card>
                </div>
                <div className="flex flex-col justify-center space-y-4">
                    <div className="space-y-2">
                        <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-semibold">AI-Powered Efficiency</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Your Personal AI Analyst</h2>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Automatically analyze submissions against your investment mandate. Generate ideal operator profiles for your venture ideas. Summarize pitch decks and financials in seconds. Spend less time on diligence and more time on decisions.
                        </p>
                    </div>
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
