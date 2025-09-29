import { DocumentProcessor } from "@/components/documents/document-processor";
import { getDocuments } from "@/lib/data";

export default function DocumentsPage() {
    const documents = getDocuments();
    return (
        <div>
            <header className="mb-8">
                <h1 className="text-3xl font-bold font-headline">Document Hub</h1>
                <p className="text-muted-foreground">
                    Upload and analyze your critical venture documents.
                </p>
            </header>
            <DocumentProcessor initialDocuments={documents} />
        </div>
    );
}
