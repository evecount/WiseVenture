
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
import { BookOpen, Lightbulb, Map, Milestone, ShieldCheck, DraftingCompass, Telescope, Anchor, ShipWheel, BarChart, Scale, BookUser, FileText, Bot, Loader2, Info, Lock, Key } from "lucide-react";
import { costItems } from "@/lib/data";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const ACCESS_CODE = "LAUNCH";

export function FounderWorkbook() {
  const [formData, setFormData] = React.useState<any>({});
  const [isLoading, setIsLoading] = React.useState(false);
  const [accessCodeInput, setAccessCodeInput] = React.useState("");
  const [isFormEnabled, setIsFormEnabled] = React.useState(false);
  const [accessError, setAccessError] = React.useState("");
  
  const [isSubmittingInterest, setIsSubmittingInterest] = React.useState(false);
  const [isInterestDialogOpen, setIsInterestDialogOpen] = React.useState(false);
  const [interestFormData, setInterestFormData] = React.useState({
    name: "",
    email: "",
    companyName: "",
    website: "",
    pitch: "",
  });

  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [id]: value }));
  };

  const handleCheckboxChange = (id: string, checked: boolean) => {
    setFormData((prev: any) => ({ ...prev, [id]: checked }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, files } = e.target;
    if (files && files.length > 0) {
      setFormData((prev: any) => ({ ...prev, [id]: files[0].name }));
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      await addDoc(collection(db, "submissions"), {
        ...formData,
        submittedAt: new Date(),
        type: 'full-workbook'
      });
      toast({
        title: "Submission Successful",
        description: "Your workbook has been submitted to the investor.",
      });
      // This is a simplified reset. For a real app, you might want a more robust solution.
      setFormData({});
      const form = document.getElementById("workbook-form") as HTMLFormElement;
      if (form) form.reset();

    } catch (error) {
      console.error("Error adding document: ", error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "There was an error submitting your workbook. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAccessCodeSubmit = () => {
    if (accessCodeInput.toUpperCase() === ACCESS_CODE) {
      setIsFormEnabled(true);
      setAccessError("");
    } else {
      setAccessError("Invalid access code. Please try again.");
    }
  };

  const handleInterestFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setInterestFormData(prev => ({ ...prev, [id]: value }));
  }

  const handleInterestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingInterest(true);
    try {
      await addDoc(collection(db, "submissions"), {
        name: interestFormData.name,
        email: interestFormData.email,
        companyName: interestFormData.companyName || 'Untitled Project',
        website: interestFormData.website,
        pitch: interestFormData.pitch,
        submittedAt: new Date(),
        type: 'interest-form',
      });
      
      toast({
          title: "Interest Submitted",
          description: "Your information has been sent to the investor for review.",
      });
      
      setInterestFormData({ name: "", email: "", companyName: "", website: "", pitch: "" });
      setIsInterestDialogOpen(false); // Close the dialog
    } catch (error) {
        console.error("Error submitting interest form:", error);
        toast({
            variant: "destructive",
            title: "Submission Failed",
            description: "There was an error submitting your interest. Please try again.",
        });
    } finally {
        setIsSubmittingInterest(false);
    }
  };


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

          {!isFormEnabled && (
            <Card className="mb-8 border-primary">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><Key className="h-6 w-6" /> Workbook Locked</CardTitle>
                <CardDescription>
                  This workbook is currently in read-only mode. To begin editing, please enter the access code provided by the investor. If you don't have a code, you can request access.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-full sm:w-auto flex-grow">
                    <Label htmlFor="access-code" className="sr-only">Access Code</Label>
                    <Input
                        id="access-code"
                        type="password"
                        value={accessCodeInput}
                        onChange={(e) => setAccessCodeInput(e.target.value)}
                        placeholder="Enter access code"
                    />
                     {accessError && <p className="text-destructive text-sm mt-2">{accessError}</p>}
                  </div>
                  <Button onClick={handleAccessCodeSubmit} className="w-full sm:w-auto">Unlock Workbook</Button>
                  <Separator orientation="vertical" className="h-6 hidden sm:block" />
                    <Dialog open={isInterestDialogOpen} onOpenChange={setIsInterestDialogOpen}>
                        <DialogTrigger asChild>
                            <Button variant="outline" className="w-full sm:w-auto">Request Access</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Request Access</DialogTitle>
                                <DialogDescription>
                                    Submit your basic information and elevator pitch to the investor for consideration.
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={handleInterestSubmit} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Your Name</Label>
                                        <Input id="name" value={interestFormData.name} onChange={handleInterestFormChange} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Your Email</Label>
                                        <Input id="email" type="email" value={interestFormData.email} onChange={handleInterestFormChange} required />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="companyName">Company Name</Label>
                                        <Input id="companyName" value={interestFormData.companyName} onChange={handleInterestFormChange} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="website">Website (Optional)</Label>
                                        <Input id="website" value={interestFormData.website} onChange={handleInterestFormChange} />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="pitch">Elevator Pitch</Label>
                                    <Textarea id="pitch" value={interestFormData.pitch} onChange={handleInterestFormChange} required placeholder="What problem are you solving and for whom?" />
                                </div>
                                <Button type="submit" className="w-full" disabled={isSubmittingInterest}>
                                    {isSubmittingInterest ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : "Submit Interest"}
                                </Button>
                            </form>
                        </DialogContent>
                    </Dialog>
              </CardContent>
            </Card>
          )}
          
          <form id="workbook-form">
          <Card className="mb-8">
            <CardHeader className="flex flex-row items-start gap-4">
              <Info className="h-8 w-8 text-primary mt-1" />
              <div>
                <CardTitle className="font-headline">A Note to the Ambitious Founder</CardTitle>
                <CardDescription>How to get a foot in the door.</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Welcome. You've been given access to this guided workbook because an investor sees potential in your vision. This is the internal tool they use to vet opportunities before taking a formal meeting. It's designed to test your thinking, clarify your strategy, and prove you have the discipline required to build a real business.
              </p>
              <p className="text-muted-foreground mt-2">
                Answering these questions thoughtfully is the single best way to get a foot in the door. Good luck.
              </p>
            </CardContent>
          </Card>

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
                Before you commit, you must pass this test. Startups require enormous personal time, sacrifice, and the emotional resilience to do unglamorous work. If you are not prepared to be the CEO, the lead technician, the customer service agent, and the bookkeeper, this journey will likely end prematurely.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <h4 className="font-semibold">The Founder's Risk Check</h4>
                <div className="flex items-center justify-between p-3 rounded-md border">
                  <div>
                    <Label htmlFor="risk-check-1">Am I willing to do 100% of the manual work for the first 50 sales/clients (e.g., packing orders, onboarding clients)? (5-10 hours/week)</Label>
                  </div>
                  <Checkbox id="risk-check-1" disabled={!isFormEnabled} onCheckedChange={(checked) => handleCheckboxChange("risk-check-1", checked as boolean)} />
                </div>
                <div className="flex items-center justify-between p-3 rounded-md border">
                  <div>
                    <Label htmlFor="risk-check-2">Am I prepared to handle every customer service complaint (via email/social media) personally? (3-5 hours/week)</Label>
                  </div>
                  <Checkbox id="risk-check-2" disabled={!isFormEnabled} onCheckedChange={(checked) => handleCheckboxChange("risk-check-2", checked as boolean)} />
                </div>
                <div className="flex items-center justify-between p-3 rounded-md border">
                  <div>
                    <Label htmlFor="risk-check-3">Can I commit 2 hours every Sunday to managing my books, metrics, and budgeting? (2 hours/week)</Label>
                  </div>
                  <Checkbox id="risk-check-3" disabled={!isFormEnabled} onCheckedChange={(checked) => handleCheckboxChange("risk-check-3", checked as boolean)} />
                </div>
                <div className="flex items-center justify-between p-3 rounded-md border">
                  <div>
                    <Label htmlFor="risk-check-4">Do I accept that I will likely take $0 salary for the first 6 months to a year?</Label>
                  </div>
                  <Checkbox id="risk-check-4" disabled={!isFormEnabled} onCheckedChange={(checked) => handleCheckboxChange("risk-check-4", checked as boolean)} />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card>
                <CardContent className="p-6 space-y-4">
                    <div>
                        <Label htmlFor="companyName">My company name is</Label>
                        <Input id="companyName" placeholder="Your Company Name" disabled={!isFormEnabled} onChange={handleInputChange} />
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div>
                            <Label htmlFor="product">We sell/provide</Label>
                            <Input id="product" placeholder="products/services/app" disabled={!isFormEnabled} onChange={handleInputChange}/>
                        </div>
                        <div>
                            <Label htmlFor="customer">to</Label>
                            <Input id="customer" placeholder="target customer" disabled={!isFormEnabled} onChange={handleInputChange}/>
                        </div>
                        <div>
                            <Label htmlFor="problem">to solve the problem of</Label>
                            <Input id="problem" placeholder="customer pain point" disabled={!isFormEnabled} onChange={handleInputChange}/>
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="research">I have researched this and my inspiration is from observing competitors</Label>
                        <Textarea id="research" placeholder="Describe your research and inspiration..." disabled={!isFormEnabled} onChange={handleInputChange}/>
                    </div>
                    <div>
                        <Label htmlFor="impact">I hope that I help people by</Label>
                        <Textarea id="impact" placeholder="Describe the impact you want to make..." disabled={!isFormEnabled} onChange={handleInputChange}/>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="investment">I have calculated the costs and plan to commit at least</Label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span>
                                <Input id="investment" type="number" placeholder="0.00" className="pl-7" disabled={!isFormEnabled} onChange={handleInputChange}/>
                            </div>
                        </div>
                        <div>
                            <Label>to invest in the effort towards my launch.</Label>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="salary">My business will allocate a monthly salary of</Label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span>
                                <Input id="salary" type="number" placeholder="0.00" className="pl-7" disabled={!isFormEnabled} onChange={handleInputChange}/>
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="salaryDate">for the founder/owner, starting in</Label>
                            <Input id="salaryDate" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/>
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="salesTarget">I will make this money by setting a target of making this number of sales per week</Label>
                        <Input id="salesTarget" type="number" placeholder="Number of sales or active users" disabled={!isFormEnabled} onChange={handleInputChange}/>
                        <p className="text-sm text-muted-foreground mt-1">within 3 months of me launching my business.</p>
                    </div>

                    <div className="pt-4">
                        <Label className="font-bold">Founder’s Commitment Statement</Label>
                        <p className="text-sm text-muted-foreground italic mb-4">I have reviewed the required sweat equity and the financial risks involved, and I commit to putting in the necessary personal time and effort. I acknowledge that success hinges primarily on my dedication, not solely on capital investment.</p>
                        <Input id="signature" placeholder="Your Signature" disabled={!isFormEnabled} onChange={handleInputChange}/>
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
                    <Label htmlFor="painfulProblem">Write the single, most painful problem your business exists to solve.</Label>
                    <Textarea id="painfulProblem" placeholder="Customer's painful problem..." disabled={!isFormEnabled} onChange={handleInputChange} />
                    <Separator className="my-6" />
                    <Label htmlFor="valueProposition">Mini-Exercise: Write your Value Proposition in 15 words or less.</Label>
                    <p className="text-sm text-muted-foreground mb-2">What makes your business unique where you are? How do people benefit from your system or products? It must tell the customer exactly what you do and why you're different.</p>
                    <Input id="valueProposition" placeholder="Value Proposition: If you are explaining your business to a trusted friend or relative, what would you say?" disabled={!isFormEnabled} onChange={handleInputChange}/>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline">Chapter 2: The Ideal Co-Pilot</CardTitle>
                    <CardDescription>We often dream of a huge audience, but great launches start by delighting one person. Describe the single, most important person you need to reach first. Are they the largest segment of your potential audience? Give them a name and imagine who they are.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div><Label htmlFor="personaName">My First Customer's Name (Persona):</Label><Input id="personaName" disabled={!isFormEnabled} onChange={handleInputChange} /></div>
                        <div><Label htmlFor="personaFrustration">Their Biggest Daily Frustration:</Label><Input id="personaFrustration" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                        <div><Label htmlFor="personaReach">How would I reach them?</Label><Input id="personaReach" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                        <div><Label htmlFor="personaOffer">What is the first thing I would offer them?</Label><Input id="personaOffer" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                    </div>
                    <Separator className="my-4" />
                    <Label htmlFor="telemarketerScript" className="font-semibold">Write a SCRIPT as if you were a Telemarketer.</Label>
                    <Textarea id="telemarketerScript" placeholder="My name is... from... This call is an update/promotion/survey..." className="min-h-[150px]" disabled={!isFormEnabled} onChange={handleInputChange}/>
                    <Label htmlFor="qualifyingQuestions">IF YES, Interested: Ask Qualifying Questions (e.g. Are you married?, Do you have children?)</Label>
                    <Input id="qualifyingQuestions" placeholder="Your qualifying questions..." disabled={!isFormEnabled} onChange={handleInputChange}/>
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
                        <CardDescription>Before you commit significant capital, we must define the rules of money. Your Runway is the most precious resource.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div>
                                <Label htmlFor="runawayCalculation">The Runaway Calculation: How much money can the business spend on non-inventory, operational costs (e.g., rent, software, content, packaging) before the first sale?</Label>
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span>
                                    <Input id="runawayCalculation" type="number" placeholder="Calculated 3-Month Operating Cost" className="pl-7" disabled={!isFormEnabled} onChange={handleInputChange}/>
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="inventoryReason">For Product businesses: Why are you buying inventory? What market evidence (not hope!) confirms these units will sell within 90 days?</Label>
                                <Textarea id="inventoryReason" placeholder="Note: Only buy what you need to validate the market, not what you need to flood it." disabled={!isFormEnabled} onChange={handleInputChange}/>
                            </div>
                            <Alert>
                                <Lightbulb className="h-4 w-4" />
                                <AlertTitle>Easy Win Checklist</AlertTitle>
                                <AlertDescription>
                                  <div className="flex items-center space-x-2"><Checkbox id="ew-bank" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('ew-bank', c as boolean)} /><Label htmlFor="ew-bank">Opened a dedicated Business Bank Account.</Label></div>
                                  <div className="flex items-center space-x-2"><Checkbox id="ew-expense" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('ew-expense', c as boolean)} /><Label htmlFor="ew-expense">Set up a basic Expense Tracking System (even a simple spreadsheet).</Label></div>
                                </AlertDescription>
                            </Alert>
                            <Alert variant="destructive">
                                <Lightbulb className="h-4 w-4" />
                                <AlertTitle>Tip</AlertTitle>
                                <AlertDescription>
                                    If you're unsure of your first month's expenses, estimate high! It's safer to overestimate risk than revenue. For product businesses, validate the market by buying only what you need to make ~5 sales. Don’t buy a forest to sell one leaf.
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
                                                            <Input id={`cost-${catIndex}-${itemIndex}`} type="number" placeholder="0.00" className="pl-7 text-right" disabled={!isFormEnabled} onChange={handleInputChange}/>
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
                        <Label htmlFor="cogs">Cost of Goods/Service Sold (COGS): Calculate the true cost of delivering one unit of value. (e.g., Product: Raw Material + Labor + Packaging. Service/App: Server costs, API fees, support time per user).</Label>
                        <div className="relative"><span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span><Input id="cogs" type="number" placeholder="Cost per Unit/User" className="pl-7" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                        <Label htmlFor="breakevenVolume">Breakeven Volume: Your monthly Fixed Operating Costs are $X. How many units/subscriptions must you sell each month to cover only those fixed costs?</Label>
                        <Input id="breakevenVolume" type="number" placeholder="Units/Subscriptions per month" disabled={!isFormEnabled} onChange={handleInputChange}/>
                        <Label htmlFor="retailPriceFormula">Retail Price Formula: Based on your COGS and desired profit margin, define your pricing strategy. (e.g., Product: 3x COGS, SaaS: 5x cost per user, Service: Hourly Rate x Hours).</Label>
                        <Textarea id="retailPriceFormula" placeholder="Wholesale price, retail price, subscription tiers, and pricing strategy..." disabled={!isFormEnabled} onChange={handleInputChange}/>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">II. Financial Structure</h4>
                      <div className="mt-2 space-y-4 rounded-md border p-4">
                        <Label htmlFor="runway6Month">The 6-Month Runway (Cash Management): Calculate your total Monthly Operating Cost (MOC). How much capital reserve do you need to survive 6 months of zero sales? (MOC x 6)</Label>
                        <div className="relative"><span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span><Input id="runway6Month" type="number" placeholder="Capital Reserve" className="pl-7" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                        <Label htmlFor="cacJustification">Customer Acquisition Cost (CAC): If you spend $500 on ads and get 50 customers, your CAC is $10. Is your profit margin or customer lifetime value (LTV) high enough to justify this?</Label>
                        <Textarea id="cacJustification" placeholder="Justify your CAC..." disabled={!isFormEnabled} onChange={handleInputChange}/>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">III. Legal & Compliance</h4>
                      <div className="mt-2 space-y-4 rounded-md border p-4">
                        <Label htmlFor="taxDueDate">Sales Tax / VAT Liability: Research the local threshold for registering for Sales Tax or VAT. What is the due date for your first tax filing?</Label>
                        <Input id="taxDueDate" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/>
                        <Label htmlFor="liabilitySentence">Product/Service Liability & Terms: What single sentence in your website's Terms & Conditions limits your liability for misuse of your product or service?</Label>
                        <Textarea id="liabilitySentence" placeholder="Liability limiting sentence..." disabled={!isFormEnabled} onChange={handleInputChange}/>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">IV. Capacity & Logistics</h4>
                      <div className="mt-2 space-y-4 rounded-md border p-4">
                        <Label htmlFor="moqRisk">Scalability Risk: For products, what is your supplier's MOQ? For services/apps, what is your capacity limit (e.g., clients per month, concurrent users) before performance degrades?</Label>
                        <Input id="moqRisk" type="number" placeholder="MOQ in Units or Max Capacity" disabled={!isFormEnabled} onChange={handleInputChange}/>
                        <Label htmlFor="shippingStrategy">Delivery Strategy: For products, is shipping Free, Flat Rate, or Calculated? For services, what is your client onboarding process?</Label>
                        <Input id="shippingStrategy" placeholder="Shipping Strategy or Onboarding Process" disabled={!isFormEnabled} onChange={handleInputChange}/>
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
                                    <TableRow><TableCell className="font-semibold">1. Awareness</TableCell><TableCell>Hear about us.</TableCell><TableCell><Input id="pipeline-awareness" placeholder="Your action..." disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                    <TableRow><TableCell className="font-semibold">2. Interest</TableCell><TableCell>Example: Clicks through a social media link.</TableCell><TableCell><Input id="pipeline-interest" placeholder="Your action..." disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                    <TableRow><TableCell className="font-semibold">3. Consideration</TableCell><TableCell>Example: Views the product or reviews page.</TableCell><TableCell><Input id="pipeline-consideration" placeholder="Your action..." disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                    <TableRow><TableCell className="font-semibold">4. Conversion</TableCell><TableCell>Example: Completes payment and checkout.</TableCell><TableCell><Input id="pipeline-conversion" placeholder="Your action..." disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                    <TableRow><TableCell className="font-semibold">5. Retention/Advocacy</TableCell><TableCell>Example: Receives product and follows up.</TableCell><TableCell><Input id="pipeline-retention" placeholder="Your action..." disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                </TableBody>
                            </Table>
                            <Separator className="my-6" />
                            <Label htmlFor="emergencyPlan">The Emergency Plan: If your primary operational system (e.g., your website, key software) crashed, who is the first person you call, and what is the immediate fallback plan?</Label>
                            <Input id="emergencyPlan" placeholder="Emergency Contact/Plan..." disabled={!isFormEnabled} onChange={handleInputChange}/>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle className="font-headline">Sample Process Flow: Customer Onboarding & Delivery</CardTitle><CardDescription>Rewrite the Action Taken column to reflect the specific tools and processes you will use (e.g., packaging materials, shipping provider, onboarding software).</CardDescription></CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader><TableRow><TableHead>Step</TableHead><TableHead>Action Taken</TableHead><TableHead>Operational Standard (Goal)</TableHead><TableHead>Responsible</TableHead></TableRow></TableHeader>
                                <TableBody>
                                    <TableRow><TableCell>1. Order/Signup Received</TableCell><TableCell><Textarea id="flow-order-received" defaultValue="System: Confirmation email is automatically sent to the customer/user and the sales spreadsheet/CRM is updated." disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell>Immediate (within 1 minute)</TableCell><TableCell>Website/CRM Software</TableCell></TableRow>
                                    <TableRow><TableCell>2. Resource Check</TableCell><TableCell><Textarea id="flow-inventory-check" defaultValue="Decision: Verify the item is in stock or service capacity is available. IF YES → Proceed. IF NO → Notify customer of backorder/waitlist." disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell>Within 1 hour of order</TableCell><TableCell>Founder/System</TableCell></TableRow>
                                    <TableRow><TableCell>3. Picking/Packing/Provisioning</TableCell><TableCell><Textarea id="flow-picking-packing" defaultValue="Product: Item is packaged securely. Service/App: User account is provisioned, welcome materials prepared." disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell>Within 1 business day</TableCell><TableCell>Founder/Automated System</TableCell></TableRow>
                                    <TableRow><TableCell>4. Shipping/Onboarding</TableCell><TableCell><Textarea id="flow-shipping-tracking" defaultValue="Product: Package is shipped, tracking sent. Service/App: Welcome email with login/onboarding steps is sent." disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell>Within 2 business days</TableCell><TableCell>Founder/Email System</TableCell></TableRow>
                                    <TableRow><TableCell>5. Post-Delivery/Onboarding Check</TableCell><TableCell><Textarea id="flow-post-fulfillment" defaultValue="System: Automatic email is sent two days after delivery/signup, asking for a review or offering help." disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell>Automated</TableCell><TableCell>Email Marketing Software</TableCell></TableRow>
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
                                        <TableRow><TableCell>Instagram/TikTok</TableCell><TableCell className="text-center"><Checkbox id="channel-insta" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('channel-insta', c as boolean)}/></TableCell><TableCell><Input id="reason-insta" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Facebook Groups</TableCell><TableCell className="text-center"><Checkbox id="channel-fb" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('channel-fb', c as boolean)}/></TableCell><TableCell><Input id="reason-fb" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Pinterest</TableCell><TableCell className="text-center"><Checkbox id="channel-pinterest" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('channel-pinterest', c as boolean)}/></TableCell><TableCell><Input id="reason-pinterest" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>YouTube</TableCell><TableCell className="text-center"><Checkbox id="channel-youtube" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('channel-youtube', c as boolean)}/></TableCell><TableCell><Input id="reason-youtube" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                    </TableBody>
                                </Table>
                                <Label htmlFor="primaryChannel" className="mt-4 block">My Primary Marketing Channel for the next 90 days will be:</Label><Input id="primaryChannel" disabled={!isFormEnabled} onChange={handleInputChange}/>
                            </div>
                            <Separator />
                            <div>
                                <h4 className="font-semibold">2. The Content Test Plan</h4>
                                <p className="text-sm text-muted-foreground mb-2">We're testing messaging, not budget.</p>
                                <Table>
                                    <TableHeader><TableRow><TableHead>Test Variable</TableHead><TableHead>Messaging A (Bold Statement/Hook)</TableHead><TableHead>Messaging B (Practical Benefit/Solution)</TableHead><TableHead>Result (After 7 Days)</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        <TableRow><TableCell>Headline/Title</TableCell><TableCell><Input id="test-headline-a" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell><Input id="test-headline-b" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell><Input id="test-headline-result" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Call-to-Action (CTA)</TableCell><TableCell><Input id="test-cta-a" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell><Input id="test-cta-b" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell><Input id="test-cta-result" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Visual/Image</TableCell><TableCell><Textarea id="test-visual-a" placeholder="Describe style A" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell><Textarea id="test-visual-b" placeholder="Describe style B" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell><Input id="test-visual-result" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                    </TableBody>
                                </Table>
                            </div>
                            <Separator />
                            <div>
                                <h4 className="font-semibold">3. The Daily Marketing Win</h4>
                                <Label htmlFor="dailyMarketingWin">What is the one small marketing task you will complete every single day, no matter what?</Label>
                                <Input id="dailyMarketingWin" placeholder="Example: Post one Instagram Story, comment on five competitor posts..." disabled={!isFormEnabled} onChange={handleInputChange}/>
                            </div>
                            <Alert>
                                <Milestone className="h-4 w-4" />
                                <AlertTitle>Final Checklist for Launch Readiness:</AlertTitle>
                                <AlertDescription>
                                    <div className="flex items-center space-x-2"><Checkbox id="fc-1" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('fc-1', c as boolean)}/><Label htmlFor="fc-1">My Primary Marketing Channel is selected and justified.</Label></div>
                                  <div className="flex items-center space-x-2"><Checkbox id="fc-2" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('fc-2', c as boolean)}/><Label htmlFor="fc-2">I have three pieces of test content ready to deploy (Messaging A/B).</Label></div>
                                  <div className="flex items-center space-x-2"><Checkbox id="fc-3" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('fc-3', c as boolean)}/><Label htmlFor="fc-3">I have identified my Daily Marketing Win and scheduled it for 15 minutes a day.</Label></div>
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
                                <h4 className="font-semibold">The Physical/Digital Reality (Sourcing & Infrastructure)</h4>
                                <div className="mt-2 space-y-4 rounded-md border p-4">
                                    <div><Label htmlFor="supplierName">The Supplier/Technology Hook: Who/what makes your service possible? (e.g., Manufacturer, key software/API, core platform).</Label><Input id="supplierName" placeholder="Supplier Name/Technology Stack" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                                    <div><Label htmlFor="qualityStandard">Quality Check: What is the single non-negotiable quality standard you demand? (e.g., material grade for products, uptime for apps).</Label><Input id="qualityStandard" placeholder="My Quality Standard" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div><Label htmlFor="moq">Capacity Risk: What is the Minimum Order Quantity or user load before costs scale?</Label><Input id="moq" type="number" placeholder="MOQ (Units) or User Limit" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                                        <div><Label htmlFor="initialOrderCost">Cost of Initial Order/Setup</Label><div className="relative"><span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span><Input id="initialOrderCost" type="number" placeholder="Cost" className="pl-7" disabled={!isFormEnabled} onChange={handleInputChange}/></div></div>
                                    </div>
                                    <div><Label htmlFor="defectPlan">Contingency Plan: If a supplier fails or a key service goes down, what is your guaranteed resolution?</Label><Input id="defectPlan" placeholder="Defect/Outage Resolution Plan" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-semibold">The Customer Experience (Packaging/Onboarding)</h4>
                                <div className="mt-2 overflow-x-auto">
                                    <Table>
                                        <TableHeader><TableRow><TableHead>Element</TableHead><TableHead>Your Decision / Cost per unit/user</TableHead><TableHead>Why It Matters</TableHead></TableRow></TableHeader>
                                        <TableBody>
                                            <TableRow><TableCell>Primary Packaging / Welcome Email</TableCell><TableCell><Input id="packaging-primary" placeholder="Decision & Cost/Unit" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell className="text-sm text-muted-foreground">Protects the product / Sets the first impression for a service.</TableCell></TableRow>
                                            <TableRow><TableCell>Internal Branding / Onboarding UI</TableCell><TableCell><Input id="packaging-branding" placeholder="Decision & Cost/Unit" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell className="text-sm text-muted-foreground">Creates a memorable moment and drives engagement.</TableCell></TableRow>
                                            <TableRow><TableCell>Shipping Protection / Support Docs</TableCell><TableCell><Input id="packaging-protection" placeholder="Decision & Cost/Unit" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell className="text-sm text-muted-foreground">Prevents damage claims / Reduces support tickets.</TableCell></TableRow>
                                            <TableRow><TableCell>Shipping Carrier / Key Communication Channel</TableCell><TableCell><Input id="packaging-carrier" placeholder="Decision & Avg. Cost/Shipment" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell><TableCell className="text-sm text-muted-foreground">Impacts customer satisfaction (speed/reliability).</TableCell></TableRow>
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
                                <p className="text-sm text-muted-foreground mb-2">Goal: The product/service can be sold, and the business can process an order/signup.</p>
                                <Table>
                                    <TableHeader><TableRow><TableHead>Micro-Task</TableHead><TableHead className="w-24">Status</TableHead><TableHead className="w-40">Target Date</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        <TableRow><TableCell>Website/App Setup: Complete the minimum viable product (MVP) landing page.</TableCell><TableCell><Checkbox id="m1-website" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m1-website', c as boolean)}/></TableCell><TableCell><Input id="m1-website-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Payment Gateway: Integrate and test the payment processing system.</TableCell><TableCell><Checkbox id="m1-payment" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m1-payment', c as boolean)}/></TableCell><TableCell><Input id="m1-payment-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Fulfillment System: Practice one mock order/onboarding.</TableCell><TableCell><Checkbox id="m1-fulfillment" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m1-fulfillment', c as boolean)}/></TableCell><TableCell><Input id="m1-fulfillment-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Inventory/Capacity: Place minimal first inventory order or confirm server capacity.</TableCell><TableCell><Checkbox id="m1-inventory" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m1-inventory', c as boolean)}/></TableCell><TableCell><Input id="m1-inventory-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Ad Creative: Finalize and save the image/video files for your first three test ads.</TableCell><TableCell><Checkbox id="m1-ad" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m1-ad', c as boolean)}/></TableCell><TableCell><Input id="m1-ad-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                    </TableBody>
                                </Table>
                            </div>
                            <div>
                                <h4 className="font-bold flex items-center gap-2"><ShieldCheck className="h-5 w-5"/>Milestone 2: Financials & Legal Readiness</h4>
                                <p className="text-sm text-muted-foreground mb-2">Goal: The business is legally registered and financially protected.</p>
                                <Table>
                                    <TableHeader><TableRow><TableHead>Micro-Task</TableHead><TableHead className="w-24">Status</TableHead><TableHead className="w-40">Target Date</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        <TableRow><TableCell>Legal Structure: Finalize the decision on the business entity.</TableCell><TableCell><Checkbox id="m2-legal" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m2-legal', c as boolean)}/></TableCell><TableCell><Input id="m2-legal-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Bank Account: Open the dedicated business bank account.</TableCell><TableCell><Checkbox id="m2-bank" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m2-bank', c as boolean)}/></TableCell><TableCell><Input id="m2-bank-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Tax ID: Apply for and receive the necessary local tax identification or business number.</TableCell><TableCell><Checkbox id="m2-tax" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m2-tax', c as boolean)}/></TableCell><TableCell><Input id="m2-tax-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Software Setup: Subscribe to and link your accounting software.</TableCell><TableCell><Checkbox id="m2-software" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m2-software', c as boolean)}/></TableCell><TableCell><Input id="m2-software-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>IP Protection: Conduct a preliminary online search for your business name and domain.</TableCell><TableCell><Checkbox id="m2-ip" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m2-ip', c as boolean)}/></TableCell><TableCell><Input id="m2-ip-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                    </TableBody>
                                </Table>
                            </div>
                            <div>
                                <h4 className="font-bold flex items-center gap-2"><BarChart className="h-5 w-5"/>Milestone 3: Ads LIVE & First Revenue</h4>
                                <p className="text-sm text-muted-foreground mb-2">Goal: The business is public, generating data, and earning money.</p>                              <Table>
                                    <TableHeader><TableRow><TableHead>Micro-Task</TableHead><TableHead className="w-24">Status</TableHead><TableHead className="w-40">Target Date</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        <TableRow><TableCell>Tracking Setup: Install and test Google Analytics or similar tracking on your website.</TableCell><TableCell><Checkbox id="m3-tracking" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m3-tracking', c as boolean)}/></TableCell><TableCell><Input id="m3-tracking-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Platform Launch: Launch your primary social media channel with 15 pieces of introductory content.</TableCell><TableCell><Checkbox id="m3-platform" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m3-platform', c as boolean)}/></TableCell><TableCell><Input id="m3-platform-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>Ad Launch: Set the daily budget and launch your A/B test marketing content.</TableCell><TableCell><Checkbox id="m3-ad-launch" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m3-ad-launch', c as boolean)}/></TableCell><TableCell><Input id="m3-ad-launch-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>First Sale Audit: Process the first order entirely, confirming payment, delivery, and accounting work.</TableCell><TableCell><Checkbox id="m3-first-sale" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m3-first-sale', c as boolean)}/></TableCell><TableCell><Input id="m3-first-sale-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
                                        <TableRow><TableCell>90-Day Review: Schedule a firm date on your calendar (Day 91) to review your Runway and North Star Metric.</TableCell><TableCell><Checkbox id="m3-review" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('m3-review', c as boolean)}/></TableCell><TableCell><Input id="m3-review-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell></TableRow>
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
                                            <TableCell><Input id="doc-legal-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Financial Rigor: Research local accounting standards and calculation of [Owner Salary] and [Breakeven Volume].</TableCell>
                                            <TableCell className="text-sm">3. Projected 12-Month Cash Flow Statement<br/>4. Bank Account Details</TableCell>
                                            <TableCell><Input id="doc-financial-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>Operational Security: Define my [Supplier Contract] and [Website Terms & Conditions].</TableCell>
                                            <TableCell className="text-sm">5. Key Supplier/Technology Quote or Contract<br/>6. Draft of Website Terms of Service / Refund Policy</TableCell>
                                            <TableCell><Input id="doc-ops-date" type="date" disabled={!isFormEnabled} onChange={handleInputChange}/></TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </div>
                            <div>
                                <h4 className="font-semibold">The Commitment Portfolio</h4>
                                <p className="text-sm text-muted-foreground mb-2">Attach or digitally reference the following final documents.</p>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2"><FileText className="h-4 w-4 text-muted-foreground" /><Label htmlFor="file-cv">Founder's CV / Resume</Label><Input id="file-cv" type="file" className="ml-auto" disabled={!isFormEnabled} onChange={handleFileChange}/></div>
                                    <div className="flex items-center gap-2"><Bot className="h-4 w-4 text-muted-foreground" /><Label htmlFor="file-marketing">Initial Marketing Asset</Label><Input id="file-marketing" type="file" className="ml-auto" disabled={!isFormEnabled} onChange={handleFileChange} /></div>
                                    <div className="flex items-center gap-2"><Scale className="h-4 w-4 text-muted-foreground" /><Label htmlFor="file-funds">Proof of Funds</Label><Input id="file-funds" type="file" className="ml-auto" disabled={!isFormEnabled} onChange={handleFileChange}/></div>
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
                                        <div><Label htmlFor="review-usp">The Value Proposition:</Label><Input id="review-usp" placeholder="Unique Selling Proposition (1 sentence)" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                                        <div><Label htmlFor="review-north-star">The North Star Metric:</Label><Input id="review-north-star" placeholder="e.g., Repeat Purchase Rate" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                                        <div><Label htmlFor="review-customer">The First Customer:</Label><Input id="review-customer" placeholder="Persona: age, location, pain point" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-semibold flex items-center gap-2"><Anchor className="h-5 w-5" />SECTION II: The Financial Firewall</h4>
                                    <div className="mt-2 space-y-2">
                                        <div><Label htmlFor="review-first-dollar">The "First Dollar Out" Audit:</Label><Input id="review-first-dollar" placeholder="List 3 most expensive non-inventory items" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                                        <div><Label htmlFor="review-inventory-risk">Inventory/Capacity Risk Assessment:</Label><Input id="review-inventory-risk" placeholder="Max units/users to support for 6 months" disabled={!isFormEnabled} onChange={handleInputChange}/></div>
                                        <div className="flex flex-col gap-2 pt-2">
                                            <div className="flex items-center space-x-2"><Checkbox id="rr-1" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('rr-1', c as boolean)} /><Label htmlFor="rr-1">Create a dedicated business bank account.</Label></div>
                                            <div className="flex items-center space-x-2"><Checkbox id="rr-2" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('rr-2', c as boolean)} /><Label htmlFor="rr-2">Set a daily budget cap for your first 7 days of ads.</Label></div>
                                            <div className="flex items-center space-x-2"><Checkbox id="rr-3" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('rr-3', c as boolean)} /><Label htmlFor="rr-3">Calculate your 3-Month Runway budget.</Label></div>
                                            <div className="flex items-center space-x-2"><Checkbox id="rr-4" disabled={!isFormEnabled} onCheckedChange={(c) => handleCheckboxChange('rr-4', c as boolean)} /><Label htmlFor="rr-4">Confirm NO major capital expense until validated.</Label></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <Separator />
                            <div>
                                <h4 className="font-semibold">SECTION VI: The Resilience Audit (If Things Fail)</h4>
                                <div className="mt-2 space-y-4">
                                    <div>
                                        <Label htmlFor="killSwitch">The Kill Switch Metric: What is the single, non-negotiable metric that, if consistently missed for three straight months, signals failure?</Label>
                                        <Input id="killSwitch" placeholder="e.g., Sales < 50% of MOC or Churn > 10%" disabled={!isFormEnabled} onChange={handleInputChange}/>
                                    </div>
                                    <div>
                                        <Label htmlFor="pivotStrategy">The Pivot Strategy: If the current product/marketing fails, what is the single most viable alternative?</Label>
                                        <Input id="pivotStrategy" placeholder="e.g., Change price point, target different customer" disabled={!isFormEnabled} onChange={handleInputChange}/>
                                    </div>
                                    <div>
                                        <Label htmlFor="gracefulExit">The Graceful Exit: If the business must close, what is the clear, legal plan for settling debts?</Label>
                                        <Input id="gracefulExit" placeholder="Final 3 Steps for Closure" disabled={!isFormEnabled} onChange={handleInputChange}/>
                                    </div>
                                 </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="text-center space-y-4">
                        <p className="font-bold font-headline text-lg">Congratulations. Your plan is complete. You have defined your strategy, systems, and risks. You are now ready to discuss funding with the investor.</p>
                        <div className="flex justify-center items-center gap-4">
                            <Input id="completedBy" placeholder="Completed by..." className="max-w-xs" disabled={!isFormEnabled} onChange={handleInputChange}/>
                            <Input id="completionDate" type="date" className="max-w-xs" disabled={!isFormEnabled} onChange={handleInputChange}/>
                        </div>
                        <Button size="lg" type="button" onClick={handleSubmit} disabled={!isFormEnabled || isLoading}>
                            {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : "Submit Workbook"}
                        </Button>
                    </div>

                </div>
            </section>
          </div>
          </form>
        </div>
      </div>
    </>
  );
}
