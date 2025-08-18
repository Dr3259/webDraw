import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function AboutPage() {
  const features = [
    "Full-featured diagram editor integration.",
    "Create new blank diagrams instantly.",
    "Import existing .drawio or .xml files.",
    "Support for different themes (e.g., dark mode).",
    "Multi-language support.",
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-primary">About Webdraw</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-lg">
          <p>
            <strong>Webdraw</strong> is a powerful online diagramming application built with Next.js and seamlessly integrated with the core editor of draw.io. Our goal is to provide a clean, modern, and intuitive interface for all your diagramming needs.
          </p>
          <p>
            Whether you're creating flowcharts, network diagrams, UML diagrams, or just brainstorming ideas, Webdraw provides the tools you need in a clutter-free environment.
          </p>
          <div>
            <h3 className="text-xl font-semibold mb-3">Key Features:</h3>
            <ul className="space-y-2">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <p>
            This project leverages the robustness of the open-source draw.io editor, bringing its functionality into a modern web application framework.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
