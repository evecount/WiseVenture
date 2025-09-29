import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { BookUser } from "lucide-react"

export default function ResourcePage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:px-6">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight font-headline">Founder's Workbook</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          A guide to help you refine your idea and prepare for investment.
        </p>
      </header>

      <Alert className="mb-8">
        <BookUser className="h-4 w-4" />
        <AlertTitle>Welcome, Founder!</AlertTitle>
        <AlertDescription>
          This workbook is designed to help you think through the critical aspects of your business. Completing it will not only clarify your vision but also prepare you for conversations with investors like Alex Reed.
        </AlertDescription>
      </Alert>

      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-lg font-semibold">1. The Big Picture: Vision & Mission</AccordionTrigger>
          <AccordionContent className="space-y-4 text-muted-foreground">
            <p>What is the long-term vision for your company? What is the core mission that drives you?</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Define your company's purpose beyond making money.</li>
              <li>Describe the future you are trying to create.</li>
              <li>Why are you the right person to build this?</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger className="text-lg font-semibold">2. The Problem: What are you solving?</AccordionTrigger>
          <AccordionContent className="space-y-4 text-muted-foreground">
            <p>Clearly articulate the pain point you are addressing. Who has this problem?</p>
             <ul className="list-disc pl-5 space-y-2">
              <li>Who is your target customer? Be specific.</li>
              <li>How are they solving this problem today? What are the existing alternatives?</li>
              <li>Why are current solutions inadequate?</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger className="text-lg font-semibold">3. The Solution: Your Unique Approach</AccordionTrigger>
          <AccordionContent className="space-y-4 text-muted-foreground">
            <p>Describe your product or service and how it solves the problem you've identified.</p>
             <ul className="list-disc pl-5 space-y-2">
              <li>What is your value proposition? Why is it 10x better?</li>
              <li>How does it work? (A simple demo or mockup is powerful).</li>
              <li>What is your "secret sauce" or unfair advantage? (e.g., technology, insight, network).</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
          <AccordionTrigger className="text-lg font-semibold">4. The Market: Opportunity Size</AccordionTrigger>
          <AccordionContent className="space-y-4 text-muted-foreground">
            <p>How big is the potential market for your solution?</p>
             <ul className="list-disc pl-5 space-y-2">
              <li>Define your Total Addressable Market (TAM), Serviceable Addressable Market (SAM), and Serviceable Obtainable Market (SOM).</li>
              <li>What trends are happening in this market?</li>
              <li>Provide evidence for your market size claims (bottom-up analysis is preferred over top-down).</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
         <AccordionItem value="item-5">
          <AccordionTrigger className="text-lg font-semibold">5. Go-to-Market: How will you reach customers?</AccordionTrigger>
          <AccordionContent className="space-y-4 text-muted-foreground">
            <p>How will you acquire your first 10, 100, and 1,000 customers?</p>
             <ul className="list-disc pl-5 space-y-2">
              <li>What are your initial customer acquisition channels? (e.g., direct sales, content marketing, paid ads).</li>
              <li>What is your pricing strategy?</li>
              <li>What are the key metrics you will track? (e.g., CAC, LTV, Churn).</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-6">
          <AccordionTrigger className="text-lg font-semibold">6. The Ask: What do you need?</AccordionTrigger>
          <AccordionContent className="space-y-4 text-muted-foreground">
            <p>Be clear about what you are asking for and how you will use the funds.</p>
             <ul className="list-disc pl-5 space-y-2">
              <li>How much capital are you raising?</li>
              <li>What will you use the funds for? (e.g., hiring, product development, marketing).</li>
              <li>What key milestones will this funding round enable you to achieve in the next 12-18 months?</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
