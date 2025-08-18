'use client';

import { useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileUp, PencilRuler } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const xml = e.target?.result;
        if (typeof xml === 'string') {
          sessionStorage.setItem('openXml', xml);
          router.push('/draw');
        }
      };
      reader.readAsText(file);
    }
    // Reset file input value to allow selecting the same file again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleNewDiagram = () => {
    // Ensure session storage is clear before starting a new diagram
    sessionStorage.removeItem('openXml');
    router.push('/draw');
  }

  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 text-primary">Webdraw</h1>
      <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
        Bring your ideas to life. Create, edit, and share diagrams with a powerful online editor.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Card className="text-left hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <PencilRuler className="w-10 h-10 text-primary mb-4" />
            <CardTitle>New Blank Diagram</CardTitle>
            <CardDescription>Start from scratch with a fresh canvas. Let your creativity flow.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleNewDiagram} className="w-full">
              Start Drawing
            </Button>
          </CardContent>
        </Card>

        <Card className="text-left hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <FileUp className="w-10 h-10 text-primary mb-4" />
            <CardTitle>Import a File</CardTitle>
            <CardDescription>Open a .drawio or .xml file from your device to continue your work.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleFileImportClick} className="w-full">
              Import from Device
            </Button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".drawio,.xml"
              className="hidden"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
