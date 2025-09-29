'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { FileUp, Loader2, FileText, FileX } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { summarizeDocument } from '@/ai/flows/summarize-documents';
import { ScrollArea } from '@/components/ui/scroll-area';

type Document = {
  id: string;
  name: string;
  type: string;
  size: string;
  uploaded: string;
  summary: string;
};

type DocumentProcessorProps = {
  initialDocuments: Document[];
};

export function DocumentProcessor({ initialDocuments }: DocumentProcessorProps) {
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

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

    setIsLoading(true);

    const reader = new FileReader();
    reader.readAsDataURL(selectedFile);
    reader.onload = async () => {
      const documentDataUri = reader.result as string;
      try {
        const { summary } = await summarizeDocument({ documentDataUri });
        const newDocument: Document = {
          id: `DOC${Date.now()}`,
          name: selectedFile.name,
          type: selectedFile.type.split('/')[1].toUpperCase(),
          size: `${(selectedFile.size / 1024 / 1024).toFixed(2)}MB`,
          uploaded: new Date().toISOString().split('T')[0],
          summary: summary,
        };
        setDocuments(prev => [newDocument, ...prev]);
        toast({ title: 'Success', description: 'Document uploaded and summarized.' });
      } catch (error) {
        console.error('Error summarizing document:', error);
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to process document.' });
      } finally {
        setIsLoading(false);
        setSelectedFile(null);
        // Reset file input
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
            <CardDescription>Upload a document to summarize its content using AI.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row items-center gap-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <Input id="file-upload" type="file" onChange={handleFileChange} />
                    {selectedFile && <p className="text-sm text-muted-foreground">Selected: {selectedFile.name}</p>}
                </div>
                <Button onClick={handleUpload} disabled={!selectedFile || isLoading} className="w-full sm:w-auto">
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileUp className="mr-2 h-4 w-4" />}
                    Upload & Summarize
                </Button>
            </CardContent>
        </Card>
      
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc) => (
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
                <CardContent className="flex-1">
                  <ScrollArea className="h-32">
                    <p className="text-sm text-muted-foreground">{doc.summary}</p>
                  </ScrollArea>
                </CardContent>
            </Card>
            ))}
            {documents.length === 0 && !isLoading && (
              <Card className="md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center p-12">
                  <FileX className="h-12 w-12 text-muted-foreground" />
                  <p className="mt-4 text-muted-foreground">No documents found.</p>
              </Card>
            )}
        </div>
    </div>
  );
}
