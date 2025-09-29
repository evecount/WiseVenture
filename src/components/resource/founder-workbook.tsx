
"use client";

import * as React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { BookOpen, Lightbulb, Map, Milestone, ShieldCheck, DraftingCompass, Telescope, Anchor, ShipWheel, BarChart, Scale, BookUser, FileText, Bot } from "lucide-react";
import { costItems } from "@/lib/data";

export function FounderWorkbook() {
  return (
    <>
      <div className="bg-background">
        <div className="container mx-auto max-w-5xl py-12 px-4 md:px-6">
          <header className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight font-headline flex items-center justify-center gap-3">
              <BookOpen className="h-10 w-10 text-primary" />
              The Founder's Journey: A Guided Plan
            </h1>
          </header>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="font-headline">A Note from The System Architect: Facing the Risk</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Welcome, Founder. This is not a manual; it's your story. You're not filling out forms—you're defining the foundational chapters of your future success. Your genius is the vision; this book provides the system. Write your story here.
              </p>
            </CardContent>
          </Card>

          <Card className="mb-8 border-destructive">
            <CardHeader>
              <CardTitle className="font-headline text-destructive">Mandatory Audit: The Sweat Equity Threshold</CardTitle>
              <CardDescription>
                Before you commit, you must pass this test. Startups require enormous personal time, sacrifice, and the emotional resilience to do unglamorous work. If you are not prepared to be the CEO, the packer, the customer service agent, and the bookkeeper, this journey will likely end prematurely.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <h4 className="font-semibold">The Founder's Risk Check</h4>
                <div className="flex items-center justify-between p-3 rounded-md border">
                  <div>
                    <Label htmlFor="risk-check-1">Am I willing to do 100% of the fulfillment (packing/shipping) for the first 50 orders myself? (5-10 hours/week)</Label>
                  </div>
                  <Checkbox id="risk-check-1" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-md border">
                  <div>
                    <Label htmlFor="risk-check-2">Am I prepared to handle every customer service complaint (via email/social media) personally? (3-5 hours/week)</Label>
                  </div>
                  <Checkbox id="risk-check-2" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-md border">
                  <div>
                    <Label htmlFor="risk-check-3">Can I commit 2 hours every Sunday to managing my books, inventory, and budgeting? (2 hours/week)</Label>
                  </div>
                  <Checkbox id="risk-check-3" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-md border">
                  <div>
                    <Label htmlFor="risk-check-4">Do I accept that I will likely take $0 salary for the first 6 months to a year?</Label>
                  </div>
                  <Checkbox id="risk-check-4" />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card>
                <CardContent className="p-6 space-y-4">
                    <div>
                        <Label>My company name is</Label>
                        <Input placeholder="Your Company Name" />
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div>
                            <Label>We sell</Label>
                            <Input placeholder="products/services" />
                        </div>
                        <div>
                            <Label>to</Label>
                            <Input placeholder="target customer" />
                        </div>
                        <div>
                            <Label>to solve the problem of</Label>
                            <Input placeholder="customer pain point" />
                        </div>
                    </div>
                    <div>
                        <Label>I have researched this and my inspiration is from observing competitors</Label>
                        <Textarea placeholder="Describe your research and inspiration..." />
                    </div>
                    <div>
                        <Label>I hope that I help people by</Label>
                        <Textarea placeholder="Describe the impact you want to make..." />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <Label>I have calculated the costs and plan to commit at least</Label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span>
                                <Input type="number" placeholder="0.00" className="pl-7" />
                            </div>
                        </div>
                        <div>
                            <Label>to invest in the effort towards my launch.</Label>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <Label>My business will allocate a monthly salary of</Label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span>
                                <Input type="number" placeholder="0.00" className="pl-7" />
                            </div>
                        </div>
                        <div>
                            <Label>for the founder/owner, starting in</Label>
                            <Input type="date" />
                        </div>
                    </div>
                    <div>
                        <Label>I will make this money by setting a target of making this number of sales per week</Label>
                        <Input type="number" placeholder="Number of sales" />
                        <p className="text-sm text-muted-foreground mt-1">within 3 months of me launching my business.</p>
                    </div>

                    <div className="pt-4">
                        <Label className="font-bold">Founder’s Commitment Statement</Label>
                        <p className="text-sm text-muted-foreground italic mb-4">I have reviewed the required sweat equity and the financial risks involved, and I commit to putting in the necessary personal time and effort. I acknowledge that success hinges primarily on my dedication, not solely on capital investment.</p>
                        <Input placeholder="Your Signature" />
                    </div>
                </CardContent>
            </Card>

            <section>
              <h2 className="text-3xl font-bold font-headline mb-4 flex items-center gap-3"><Lightbulb className="h-8 w-8 text-primary"/> Part I: The Discovery (Strategy & Vision)</h2>
              <p className="text-muted-foreground mb-6">Focus: Defining the problem, the solution, and the purpose.</p>
              
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline">Chapter 1: The Problem Worth Solving</CardTitle>
                    <CardDescription>The best companies don't sell products; they solve deep-seated problems. If your customer woke up tomorrow and your company vanished, what is the single thing they would miss the most?</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Label>Write the single, most painful problem your business exists to solve.</Label>
                    <Textarea placeholder="Customer's painful problem..." />
                    <Separator className="my-6" />
                    <Label>Mini-Exercise: Write your Value Proposition in 15 words or less.</Label>
                    <p className="text-sm text-muted-foreground mb-2">What makes your business unique where you are? How do people benefit from your system or products? It must tell the customer exactly what you do and why you're different.</p>
                    <Input placeholder="Value Proposition: If you are explaining your business to a trusted friend or relative, what would you say?" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline">Chapter 2: The Ideal Co-Pilot</CardTitle>
                    <CardDescription>We often dream of a huge audience, but great launches start by delighting one person. Describe the single, most important person you need to reach first. Are they the largest segment of your potential audience? Give them a name and imagine who they are.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div><Label>My First Customer's Name (Persona):</Label><Input /></div>
                        <div><Label>Their Biggest Daily Frustration:</Label><Input /></div>
                        <div><Label>How would I reach them?</Label><Input /></div>
                        <div><Label>What is the first thing I would offer them?</Label><Input /></div>
                    </div>
                    <Separator className="my-4" />
                    <Label className="font-semibold">Write a SCRIPT as if you were a Telemarketer.</Label>
                    <Textarea placeholder="My name is... from... This call is an update/promotion/survey..." className="min-h-[150px]" />
                    <Label>IF YES, Interested: Ask Qualifying Questions (e.g. Are you married?, Do you have children?)</Label>
                    <Input placeholder="Your qualifying questions..." />
                  </CardContent>
                </Card>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold font-headline mb-4 flex items-center gap-3"><DraftingCompass className="h-8 w-8 text-primary"/> Part II: The Blueprint (Financials & Legal)</h2>
              <p className="text-muted-foreground mb-6">Focus: Creating the security structures and defining financial survival.</p>
              <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Chapter 3: The Runway (The Cash Conversation)</CardTitle>
                        <CardDescription>Before you buy a single unit of inventory, we must define the rules of money. Your Runway is the most precious resource.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div>
                                <Label>The Runaway Calculation: How much money can the business spend (on non-inventory, operational costs) before the first sale?</Label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span>
                                    <Input type="number" placeholder="Calculated 3-Month Operating Cost" className="pl-7" />
                                </div>
                            </div>
                            <div>
                                <Label>Why are you buying inventory? What market evidence (not hope!) confirms these units will sell within 90 days?</Label>
                                <Textarea placeholder="Note: Only buy what you need to validate the market, not what you need to flood it." />
                            </div>
                            <Alert>
                                <Lightbulb className="h-4 w-4" />
                                <AlertTitle>Easy Win Checklist</AlertTitle>
                                <AlertDescription>
                                  <div className="flex items-center space-x-2"><Checkbox id="ew-bank" /><Label htmlFor="ew-bank">Opened a dedicated Business Bank Account.</Label></div>
                                  <div className="flex items-center space-x-2"><Checkbox id="ew-expense" /><Label htmlFor="ew-expense">Set up a basic Expense Tracking System (even a simple spreadsheet).</Label></div>
                                </AlertDescription>
                            </Alert>
                            <Alert variant="destructive">
                                <Lightbulb className="h-4 w-4" />
                                <AlertTitle>Tip</AlertTitle>
                                <AlertDescription>
                                    If you're unsure of your first month's expenses, estimate high! It's safer to overestimate risk than revenue. Validate the market by buying only what you need to make 5 sales. Don’t buy a forest to sell one leaf.
                                </AlertDescription>
                            </Alert>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Expanded List of Potential Costs</CardTitle>
                        <CardDescription>Select and fill in the estimated monthly cost for every line item that applies to your business.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-1/3">Item</TableHead>
                                        <TableHead className="w-1/3">Description</TableHead>
                                        <TableHead className="w-1/3 text-right">Estimated Monthly Cost</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {costItems.map((category, catIndex) => (
                                        <React.Fragment key={catIndex}>
                                            <TableRow className="bg-muted/50">
                                                <TableCell colSpan={3} className="font-bold text-primary">{category.category}</TableCell>
                                            </TableRow>
                                            {category.items.map((item, itemIndex) => (
                                                <TableRow key={itemIndex}>
                                                    <TableCell>{item.item}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground">{item.description}</TableCell>
                                                    <TableCell>
                                                        <div className="relative">
                                                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span>
                                                            <Input type="number" placeholder="0.00" className="pl-7 text-right" />
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </React.Fragment>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline">Other Financials & Legal - Classic Small Business</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-primary">I. Pricing & Profitability</h4>
                      <div className="mt-2 space-y-4 rounded-md border p-4">
                        <Label>Cost of Goods Sold (COGS) & Margin: Calculate the true cost of one unit. (Raw Material + Labor/Assembly + Packaging + Shipping to your warehouse).</Label>
                        <div className="relative"><span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span><Input type="number" placeholder="COGS per Unit" className="pl-7"/></div>
                        <Label>Breakeven Volume: Your monthly Fixed Operating Costs are $X. How many units must you sell each month to cover only those fixed costs?</Label>
                        <Input type="number" placeholder="Units per month" />
                        <Label>Retail Price Formula: Based on your COGS, what is your necessary wholesale price (2x COGS) and retail price (3x COGS)? Define your pricing strategy for high-volume sales.</Label>
                        <Textarea placeholder="Wholesale price, retail price, and pricing strategy..." />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">II. Financial Structure</h4>
                      <div className="mt-2 space-y-4 rounded-md border p-4">
                        <Label>The 6-Month Runway (Cash Management): Calculate your total Monthly Operating Cost (MOC). How much capital reserve do you need to survive 6 months of zero sales? (MOC x 6)</Label>
                        <div className="relative"><span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span><Input type="number" placeholder="Capital Reserve" className="pl-7"/></div>
                        <Label>Customer Acquisition Cost (CAC): If you spend $500 on Instagram Ads, and that results in 50 customers, your CAC is $10. Is your profit margin high enough to justify spending this amount to acquire one customer?</Label>
                        <Textarea placeholder="Justify your CAC..." />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">III. Legal & Compliance</h4>
                      <div className="mt-2 space-y-4 rounded-md border p-4">
                        <Label>Sales Tax / VAT Liability: Research the local threshold for registering for Sales Tax or VAT. What is the due date for your first tax filing?</Label>
                        <Input type="date" />
                        <Label>Product Liability & Terms: What single sentence in your website's Terms & Conditions limits your liability for misuse of your product? (This is crucial for physical goods.)</Label>
                        <Textarea placeholder="Liability limiting sentence..." />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">IV. Inventory & Logistics</h4>
                      <div className="mt-2 space-y-4 rounded-md border p-4">
                        <Label>Minimum Order Quantity (MOQ) Risk: Your supplier requires an MOQ of 300 units. Based on your realistic sales forecast, how many months will it take you to sell this quantity? (Aim for less than 3 months)</Label>
                        <Input type="number" placeholder="Months to sell MOQ" />
                        <Label>Shipping Cost Strategy: Define your shipping pricing strategy: Is shipping Free (cost absorbed into product price), Flat Rate, or Calculated? (Must be finalized before launch).</Label>
                        <Input placeholder="Free / Flat Rate / Calculated" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold font-headline mb-4 flex items-center gap-3"><Map className="h-8 w-8 text-primary"/> Part III: The First Expedition</h2>
              <p className="text-muted-foreground mb-6">Focus: Defining the daily action and first steps to reach the customer.</p>
                <div className="space-y-6">
                    <Card>
                        <CardHeader><CardTitle className="font-headline">My 5-Step Customer Journey (The Sales Pipeline)</CardTitle><CardDescription>Your job is to define the specific Action your customer must take to move to the next step.</CardDescription></CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader><TableRow><TableHead>Pipeline Stage</TableHead><TableHead>Customer Activity</TableHead><TableHead>Your Action Defined</TableHead></TableRow></TableHeader>
                                <TableBody>
                                    <TableRow><TableCell className="font-semibold">1. Awareness</TableCell><TableCell>Hear about us.</TableCell><TableCell><Input placeholder="Your action..." /></TableCell></TableRow>
                                    <TableRow><TableCell className="font-semibold">2. Interest</TableCell><TableCell>Example: Clicks through a social media link.</TableCell><TableCell><Input placeholder="Your action..." /></TableCell></TableRow>
                                    <TableRow><TableCell className="font-semibold">3. Consideration</TableCell><TableCell>Example: Views the product or reviews page.</TableCell><TableCell><Input placeholder="Your action..." /></TableCell></TableRow>
                                    <TableRow><TableCell className="font-semibold">4. Conversion</TableCell><TableCell>Example: Completes payment and checkout.</TableCell><TableCell><Input placeholder="Your action..." /></TableCell></TableRow>
                                    <TableRow><TableCell className="font-semibold">5. Retention/Advocacy</TableCell><TableCell>Example: Receives product and follows up.</TableCell><TableCell><Input placeholder="Your action..." /></TableCell></TableRow>
                                </TableBody>
                            </Table>
                            <Separator className="my-6" />
                            <Label>The Emergency Plan: If your primary operational system (e.g., your computer, your website) crashed, who is the first person you call, and what is the immediate fallback plan?</Label>
                            <Input placeholder="Emergency Contact/Plan..." />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle className="font-headline">Sample Process Flow Chart: Order Fulfillment (The Daily Map)</CardTitle><CardDescription>Rewrite the Action Taken column to reflect the specific packaging materials and shipping provider you will use.</CardDescription></CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader><TableRow><TableHead>Step</TableHead><TableHead>Action Taken</TableHead><TableHead>Operational Standard (Goal)</TableHead><TableHead>Responsible</TableHead></TableRow></TableHeader>
                                <TableBody>
                                    <TableRow><TableCell>1. Order Received</TableCell><TableCell><Textarea defaultValue="System: Order confirmation email is automatically sent to the customer and the sales spreadsheet/CRM is updated." /></TableCell><TableCell>Immediate (within 1 minute)</TableCell><TableCell>Website/CRM Software</TableCell></TableRow>
                                    <TableRow><TableCell>2. Inventory Check</TableCell><TableCell><Textarea defaultValue="Decision: Verify the item is in stock. IF YES → Proceed. IF NO → Immediately send a backorder notification to the customer." /></TableCell><TableCell>Within 1 hour of order receipt</TableCell><TableCell>Founder/Warehouse</TableCell></TableRow>
                                    <TableRow><TableCell>3. Picking & Packing</TableCell><TableCell><Textarea defaultValue="The correct item is retrieved, packaged securely with branding, and labeled for shipping." /></TableCell><TableCell>Within 1 business day</TableCell><TableCell>Founder/Packer</TableCell></TableRow>
                                    <TableRow><TableCell>4. Shipping & Tracking</TableCell><TableCell><Textarea defaultValue="The package is dropped off at the carrier (Post Office/Courier), and the tracking number is uploaded to the order system." /></TableCell><TableCell>Within 2 business days</TableCell><TableCell>Founder/Shipping Lead</TableCell></TableRow>
                                    <TableRow><TableCell>5. Post-Fulfillment Check</TableCell><TableCell><Textarea defaultValue="System: Automatic email is sent to the customer two days after delivery confirmation, asking for a review or follow-up." /></TableCell><TableCell>Automated (via Email Service)</TableCell><TableCell>Email Marketing Software</TableCell></TableRow>
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle className="font-headline">Chapter 6: The Whisper (Focused Marketing)</CardTitle><CardDescription>Identify your one primary marketing channel and build a test plan for it.</CardDescription></CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <h4 className="font-semibold">1. The Client Channel Audit</h4>
                                <p className="text-sm text-muted-foreground mb-2">Look back at your "First Customer Persona". Where does that person spend 80% of their online time?</p>
                                <Table>
                                    <TableHeader><TableRow><TableHead>Platform</TableHead><TableHead>Does My Ideal Client Live Here?</TableHead><TableHead>Why This Platform is My Best Option</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        <TableRow><TableCell>Instagram/TikTok</TableCell><TableCell className="text-center"><Checkbox /></TableCell><TableCell><Input /></TableCell></TableRow>
                                        <TableRow><TableCell>Facebook Groups</TableCell><TableCell className="text-center"><Checkbox /></TableCell><TableCell><Input /></TableCell></TableRow>
                                        <TableRow><TableCell>Pinterest</TableCell><TableCell className="text-center"><Checkbox /></TableCell><TableCell><Input /></TableCell></TableRow>
                                        <TableRow><TableCell>YouTube</TableCell><TableCell className="text-center"><Checkbox /></TableCell><TableCell><Input /></TableCell></TableRow>
                                    </TableBody>
                                </Table>
                                <Label className="mt-4 block">My Primary Marketing Channel for the next 90 days will be:</Label><Input />
                            </div>
                            <Separator />
                            <div>
                                <h4 className="font-semibold">2. The Content Test Plan</h4>
                                <p className="text-sm text-muted-foreground mb-2">We're testing messaging, not budget.</p>
                                <Table>
                                    <TableHeader><TableRow><TableHead>Test Variable</TableHead><TableHead>Messaging A (Bold Statement/Hook)</TableHead><TableHead>Messaging B (Practical Benefit/Solution)</TableHead><TableHead>Result (After 7 Days)</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        <TableRow><TableCell>Headline/Title</TableCell><TableCell><Input /></TableCell><TableCell><Input /></TableCell><TableCell><Input /></TableCell></TableRow>
                                        <TableRow><TableCell>Call-to-Action (CTA)</TableCell><TableCell><Input /></TableCell><TableCell><Input /></TableCell><TableCell><Input /></TableCell></TableRow>
                                        <TableRow><TableCell>Visual/Image</TableCell><TableCell><Textarea placeholder="Describe style A" /></TableCell><TableCell><Textarea placeholder="Describe style B" /></TableCell><TableCell><Input /></TableCell></TableRow>
                                    </TableBody>
                                </Table>
                            </div>
                            <Separator />
                            <div>
                                <h4 className="font-semibold">3. The Daily Marketing Win</h4>
                                <Label>What is the one small marketing task you will complete every single day, no matter what?</Label>
                                <Input placeholder="Example: Post one Instagram Story, comment on five competitor posts..." />
                            </div>
                            <Alert>
                                <Milestone className="h-4 w-4" />
                                <AlertTitle>Final Checklist for Launch Readiness:</AlertTitle>
                                <AlertDescription>
                                    <div className="flex items-center space-x-2"><Checkbox id="fc-1" /><Label htmlFor="fc-1">My Primary Marketing Channel is selected and justified.</Label></div>
                                  <div className="flex items-center space-x-2"><Checkbox id="fc-2" /><Label htmlFor="fc-2">I have three pieces of test content ready to deploy (Messaging A/B).</Label></div>
                                  <div className="flex items-center space-x-2"><Checkbox id="fc-3" /><Label htmlFor="fc-3">I have identified my Daily Marketing Win and scheduled it for 15 minutes a day.</Label></div>
                                </AlertDescription>
                            </Alert>
                        </CardContent>
                    </Card>
                </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold font-headline mb-4 flex items-center gap-3"><Telescope className="h-8 w-8 text-primary"/> Part IV: The Final Launch Sequence</h2>
              <p className="text-muted-foreground mb-6">Focus: The timeline, the review, and the continued learning.</p>
                <div className="space-y-6">
                    <Card>
                        <CardHeader><CardTitle className="font-headline">The Micro-Task Checklist</CardTitle><CardDescription>Turn the big milestones into small, non-negotiable actions.</CardDescription></CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <h4 className="font-semibold">The Physical Reality (Sourcing & Inventory)</h4>
                                <div className="mt-2 space-y-4 rounded-md border p-4">
                                    <div><Label>The Supplier Hook: Who makes your product? (Name of manufacturer, artisan, or key supplier.)</Label><Input placeholder="Supplier Name/Source" /></div>
                                    <div><Label>Quality Check: What is the single non-negotiable quality standard you demand from your supplier?</Label><Input placeholder="My Quality Standard" /></div>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div><Label>Inventory Risk (MOQ): What is the Minimum Order Quantity?</Label><Input type="number" placeholder="Supplier MOQ (Units)" /></div>
                                        <div><Label>Cost of Initial Order</Label><div className="relative"><span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span><Input type="number" placeholder="Cost" className="pl-7"/></div></div>
                                    </div>
                                    <div><Label>Returns/Defects Plan: If 10% of your first order arrives damaged, what is your supplier's guaranteed resolution?</Label><Input placeholder="Defect Resolution Plan" /></div>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-semibold">The Unboxing Experience (Packaging)</h4>
                                <div className="mt-2 overflow-x-auto">
                                    <Table>
                                        <TableHeader><TableRow><TableHead>Packaging Element</TableHead><TableHead>Your Decision / Cost per unit</TableHead><TableHead>Why It Matters</TableHead></TableRow></TableHeader>
                                        <TableBody>
                                            <TableRow><TableCell>Primary Packaging</TableCell><TableCell><Input placeholder="Decision & Cost/Unit" /></TableCell><TableCell className="text-sm text-muted-foreground">Must protect the product and represent the brand quality.</TableCell></TableRow>
                                            <TableRow><TableCell>Internal Branding</TableCell><TableCell><Input placeholder="Decision & Cost/Unit" /></TableCell><TableCell className="text-sm text-muted-foreground">Creates a memorable, shareable "unboxing" moment.</TableCell></TableRow>
                                            <TableRow><TableCell>Shipping Protection</TableCell><TableCell><Input placeholder="Decision & Cost/Unit" /></TableCell><TableCell className="text-sm text-muted-foreground">Prevents damage claims, saving you money and hassle.</TableCell></TableRow>
                                            <TableRow><TableCell>Shipping Carrier</TableCell><TableCell><Input placeholder="Decision & Avg. Cost/Shipment" /></TableCell><TableCell className="text-sm text-muted-foreground">Directly impacts your pricing strategy and customer satisfaction.</TableCell></TableRow>
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle className="font-headline">Milestones</CardTitle></CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <h4 className="font-bold flex items-center gap-2"><Milestone className="h-5 w-5"/>Milestone 1: MVP Ready & Systems Created</h4>
                                <p className="text-sm text-muted-foreground mb-2">Goal: The product can be sold, and the business can process an order.</p>
                                <Table>
                                    <TableHeader><TableRow><TableHead>Micro-Task</TableHead><TableHead className="w-24">Status</TableHead><TableHead className="w-40">Target Date</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        <TableRow><TableCell>Website Setup: Complete the minimum viable product (MVP) landing page.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                        <TableRow><TableCell>Payment Gateway: Integrate and test the payment processing system.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                        <TableRow><TableCell>Fulfillment System: Print out your Order Fulfillment Process and practice one mock order.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                        <TableRow><TableCell>Inventory Count: Place the minimal, risk-managed first inventory order.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                        <TableRow><TableCell>Ad Creative: Finalize and save the image/video files for your first three test ads.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                    </TableBody>
                                </Table>
                            </div>
                            <div>
                                <h4 className="font-bold flex items-center gap-2"><ShieldCheck className="h-5 w-5"/>Milestone 2: Financials & Legal Readiness</h4>
                                <p className="text-sm text-muted-foreground mb-2">Goal: The business is legally registered and financially protected.</p>
                                <Table>
                                    <TableHeader><TableRow><TableHead>Micro-Task</TableHead><TableHead className="w-24">Status</TableHead><TableHead className="w-40">Target Date</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        <TableRow><TableCell>Legal Structure: Finalize the decision on the business entity.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                        <TableRow><TableCell>Bank Account: Open the dedicated business bank account.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                        <TableRow><TableCell>Tax ID: Apply for and receive the necessary local tax identification or business number.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                        <TableRow><TableCell>Software Setup: Subscribe to and link your accounting software.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                        <TableRow><TableCell>IP Protection: Conduct a preliminary online search for your business name and domain.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                    </TableBody>
                                </Table>
                            </div>
                            <div>
                                <h4 className="font-bold flex items-center gap-2"><BarChart className="h-5 w-5"/>Milestone 3: Ads LIVE & First Revenue</h4>
                                <p className="text-sm text-muted-foreground mb-2">Goal: The business is public, generating data, and earning money.</p>                              <Table>
                                    <TableHeader><TableRow><TableHead>Micro-Task</TableHead><TableHead className="w-24">Status</TableHead><TableHead className="w-40">Target Date</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        <TableRow><TableCell>Tracking Setup: Install and test Google Analytics or similar tracking on your website.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                        <TableRow><TableCell>Platform Launch: Launch your primary social media channel with 15 pieces of introductory content.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                        <TableRow><TableCell>Ad Launch: Set the daily budget and launch your A/B test marketing content.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                        <TableRow><TableCell>First Sale Audit: Process the first order entirely, confirming payment, shipping, and accounting work.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                        <TableRow><TableCell>90-Day Review: Schedule a firm date on your calendar (Day 91) to review your Runway and North Star Metric.</TableCell><TableCell><Checkbox /></TableCell><TableCell><Input type="date" /></TableCell></TableRow>
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Chapter 8: The Final Audit & Professional Portfolio</CardTitle>
                            <CardDescription>This final chapter turns your workbook into a Bank-Ready Business Plan Portfolio.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <h4 className="font-semibold">The Rigorous Reader's Library: Action & Documentation</h4>
                                <Table>
                                    <TableHeader><TableRow><TableHead>Research Prompt & Action</TableHead><TableHead>Documentation to Attach / Reference</TableHead><TableHead>Status (Date Attached)</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell>Legal & Tax Compliance: Research [Business Entity Structure] and [Sales Tax/VAT Registration] in your jurisdiction.</TableCell>
                                            <TableCell className="text-sm">1. Business Registration Certificate<br/>2. Tax ID/VAT Registration Number</TableCell>
                                            <TableCell><Input type="date" /></TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Financial Rigor: Research local accounting standards and calculation of [Owner Salary] and [Breakeven Volume].</TableCell>
                                            <TableCell className="text-sm">3. Projected 12-Month Cash Flow Statement<br/>4. Bank Account Details</TableCell>
                                            <TableCell><Input type="date" /></TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Operational Security: Define my [Supplier Contract] and [Website Terms & Conditions].</TableCell>
                                            <TableCell className="text-sm">5. Key Supplier Quote or Contract<br/>6. Draft of Website Terms of Service / Refund Policy</TableCell>
                                            <TableCell><Input type="date" /></TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </div>
                            <div>
                                <h4 className="font-semibold">The Commitment Portfolio</h4>
                                <p className="text-sm text-muted-foreground mb-2">Attach or digitally reference the following final documents.</p>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2"><FileText className="h-4 w-4 text-muted-foreground" /><Label>Founder's CV / Resume</Label><Input type="file" className="ml-auto" /></div>
                                    <div className="flex items-center gap-2"><Bot className="h-4 w-4 text-muted-foreground" /><Label>Initial Marketing Asset</Label><Input type="file" className="ml-auto" /></div>
                                    <div className="flex items-center gap-2"><Scale className="h-4 w-4 text-muted-foreground" /><Label>Proof of Funds</Label><Input type="file" className="ml-auto" /></div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-primary/10 border-primary">
                        <CardHeader>
                            <CardTitle className="font-headline text-primary">Readiness Review</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-semibold flex items-center gap-2"><ShipWheel className="h-5 w-5" />SECTION I: The Strategic Core</h4>
                                    <div className="mt-2 space-y-2">
                                        <div><Label>The Value Proposition:</Label><Input placeholder="Unique Selling Proposition (1 sentence)" /></div>
                                        <div><Label>The North Star Metric:</Label><Input placeholder="e.g., Repeat Purchase Rate" /></div>
                                        <div><Label>The First Customer:</Label><Input placeholder="Persona: age, location, pain point" /></div>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-semibold flex items-center gap-2"><Anchor className="h-5 w-5" />SECTION II: The Financial Firewall</h4>
                                    <div className="mt-2 space-y-2">
                                        <div><Label>The "First Dollar Out" Audit:</Label><Input placeholder="List 3 most expensive non-inventory items" /></div>
                                        <div><Label>Inventory Risk Assessment:</Label><Input placeholder="Max units to hold for 6 months" /></div>
                                        <div className="flex flex-col gap-2 pt-2">
                                            <div className="flex items-center space-x-2"><Checkbox id="rr-1" /><Label htmlFor="rr-1">Create a dedicated business bank account.</Label></div>
                                            <div className="flex items-center space-x-2"><Checkbox id="rr-2" /><Label htmlFor="rr-2">Set a daily budget cap for your first 7 days of ads.</Label></div>
                                            <div className="flex items-center space-x-2"><Checkbox id="rr-3" /><Label htmlFor="rr-3">Calculate your 3-Month Runway budget.</Label></div>
                                            <div className="flex items-center space-x-2"><Checkbox id="rr-4" /><Label htmlFor="rr-4">Confirm NO inventory purchase until Section IV is completed.</Label></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <Separator />
                            <div>
                                <h4 className="font-semibold">SECTION VI: The Resilience Audit (If Things Fail)</h4>
                                <div className="mt-2 space-y-4">
                                    <div>
                                        <Label>The Kill Switch Metric: What is the single, non-negotiable metric that, if consistently missed for three straight months, signals failure?</Label>
                                        <Input placeholder="e.g., Sales are less than 50% of MOC" />
                                    </div>
                                    <div>
                                        <Label>The Pivot Strategy: If the current product/marketing fails, what is the single most viable alternative?</Label>
                                        <Input placeholder="e.g., Change the price point, target a different customer" />
                                    </div>
                                    <div>
                                        <Label>The Graceful Exit: If the business must close, what is the clear, legal plan for settling debts?</Label>
                                        <Input placeholder="Final 3 Steps for Closure" />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="text-center space-y-4">
                        <p className="font-bold font-headline text-lg">Congratulations. You are now ready. Your story is written, your systems are defined, and your risks are managed. Now, go and launch with confidence.</p>
                        <div className="flex justify-center items-center gap-4">
                            <Input placeholder="Completed by..." className="max-w-xs" />
                            <Input type="date" className="max-w-xs" />
                        </div>
                        <Button size="lg">Submit Workbook</Button>
                    </div>

                </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
