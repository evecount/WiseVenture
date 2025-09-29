
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { FileUp, Loader2, FileText, FileX, Link as LinkIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { summarizeDocument } from '@/ai/flows/summarize-documents';
import { ScrollArea } from '@/components/ui/scroll-area';
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, orderBy, Timestamp } from 'firebase/firestore';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useProject } from '@/context/project-context';

type Opportunity = {
  id: string;
  name: string;
}

type Document = {
  id: string;
  name: string;
  type: string;
  size: string;
  uploaded: string;
  summary: string;
  opportunityId?: string;
  opportunityName?: string;
};

export function DocumentProcessor() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [filteredDocuments, setFilteredDocuments] = useState<Document[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedOpportunity, setSelectedOpportunity] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const { toast } = useToast();
  
  const { opportunities, selectedProjectId } = useProject();

  const fetchDocs = async () => {
    setIsFetching(true);
    try {
      const oppsSnapshot = await getDocs(collection(db, "opportunities"));
      const oppsData = oppsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Opportunity));

      const docsQuery = query(collection(db, "documents"), orderBy("uploadedAt", "desc"));
      const docsSnapshot = await getDocs(docsQuery);
      const docsData = docsSnapshot.docs.map(doc => {
        const data = doc.data();
        const opportunityName = oppsData.find(o => o.id === data.opportunityId)?.name;
        return {
          id: doc.id,
          name: data.name,
          type: data.type,
          size: data.size,
          uploaded: (data.uploadedAt as Timestamp).toDate().toISOString().split('T')[0],
          summary: data.summary,
          opportunityId: data.opportunityId,
          opportunityName: opportunityName || 'N/A',
        } as Document
      });
      setDocuments(docsData);

    } catch (error) {
      console.error("Error fetching data:", error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to fetch existing documents.' });
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  useEffect(() => {
    if (!selectedProjectId || selectedProjectId === 'all') {
      setFilteredDocuments(documents);
    } else {
      setFilteredDocuments(documents.filter(doc => doc.opportunityId === selectedProjectId));
    }
  }, [selectedProjectId, documents]);


  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast({ variant: 'destructive', title: 'No file selected' });
      return;
    }
    if (!selectedOpportunity) {
      toast({ variant: 'destructive', title: 'Please link to an opportunity.' });
      return;
    }

    setIsLoading(true);

    const reader = new FileReader();
    reader.readAsDataURL(selectedFile);
    reader.onload = async () => {
      const documentDataUri = reader.result as string;
      try {
        const { summary } = await summarizeDocument({ documentDataUri });
        
        const newDocData = {
          name: selectedFile.name,
          type: selectedFile.type.split('/')[1].toUpperCase(),
          size: `${(selectedFile.size / 1024 / 1024).toFixed(2)}MB`,
          uploadedAt: new Date(),
          summary: summary,
          opportunityId: selectedOpportunity,
        };

        await addDoc(collection(db, 'documents'), newDocData);

        toast({ title: 'Success', description: 'Document uploaded and summarized.' });
        // Refresh list
        fetchDocs();

      } catch (error) {
        console.error('Error processing document:', error);
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to process document.' });
      } finally {
        setIsLoading(false);
        setSelectedFile(null);
        setSelectedOpportunity('');
        const fileInput = document.getElementById('file-upload') as HTMLInputElement;
        if(fileInput) fileInput.value = '';
      }
    };
    reader.onerror = () => {
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to read file.' });
        setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-8">
        <Card>
            <CardHeader>
            <CardTitle className="font-headline">Upload Document</CardTitle>
            <CardDescription>Upload a document, summarize its content using AI, and link it to an opportunity.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row items-end gap-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Label htmlFor="file-upload">Document</Label>
                    <Input id="file-upload" type="file" onChange={handleFileChange} />
                    {selectedFile && <p className="text-sm text-muted-foreground">Selected: {selectedFile.name}</p>}
                </div>
                 <div className="grid w-full max-w-xs items-center gap-1.5">
                    <Label htmlFor="opportunity-link">Link to Opportunity</Label>
                    <Select value={selectedOpportunity} onValueChange={setSelectedOpportunity}>
                        <SelectTrigger id="opportunity-link">
                            <SelectValue placeholder="Select an opportunity..." />
                        </SelectTrigger>
                        <SelectContent>
                            {opportunities.map(opp => (
                                <SelectItem key={opp.id} value={opp.id}>{opp.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <Button onClick={handleUpload} disabled={!selectedFile || isLoading || !selectedOpportunity} className="w-full sm:w-auto">
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileUp className="mr-2 h-4 w-4" />}
                    Upload & Summarize
                </Button>
            </CardContent>
        </Card>
      
        {isFetching ? (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredDocuments.map((doc) => (
                <Card key={doc.id} className="flex flex-col">
                    <CardHeader className="flex flex-row items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-md">
                            <FileText className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                            <CardTitle className="font-headline text-lg">{doc.name}</CardTitle>
                            <CardDescription>{doc.type} &middot; {doc.size} &middot; {doc.uploaded}</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <LinkIcon className="h-4 w-4" />
                            <span>Linked to: <strong>{doc.opportunityName}</strong></span>
                        </div>
                        <ScrollArea className="h-32">
                            <p className="text-sm text-muted-foreground">{doc.summary}</p>
                        </ScrollArea>
                    </CardContent>
                </Card>
                ))}
                {filteredDocuments.length === 0 && !isLoading && (
                <Card className="md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center p-12">
                    <FileX className="h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-muted-foreground">No documents found for the selected project.</p>
                </Card>
                )}
            </div>
        )}
    </div>
  );
}
