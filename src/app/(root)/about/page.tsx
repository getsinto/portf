import FadeIn from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/button";
import StructuredData from "@/components/seo/StructuredData";
import { generateMetadata, generateBreadcrumbSchema } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = generateMetadata({
  title: "About | Shahid Mehmood",
  description: "Learn more about Shahid Mehmood, a full-stack developer and designer.",
});

export default function AboutPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: process.env.NEXT_PUBLIC_APP_URL || "" },
    { name: "About", url: `${process.env.NEXT_PUBLIC_APP_URL}/about` },
  ]);

  return (
    <>
      <StructuredData type="Breadcrumb" data={breadcrumbSchema} />
      <main className="container mx-auto px-6 py-24">
        <FadeIn>
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-5xl font-bold text-primary mb-8">About Me</h1>
            
            <div className="prose prose-lg dark:prose-invert">
              <p className="text-xl text-foreground">
                Welcome to my portfolio! I'm a passionate full-stack developer
                dedicated to creating beautiful, functional, and user-friendly web
                applications.
              </p>
              
              <p>
                With expertise in modern web technologies including Next.js,
                TypeScript, and cloud services, I bring ideas to life through
                clean code and innovative solutions.
              </p>
            </div>
            
            <div className="flex gap-4 mt-12">
              <Button size="lg">Download Resume</Button>
              <Button variant="outline" size="lg">
                View Projects
              </Button>
            </div>
          </div>
        </FadeIn>
      </main>
    </>
  );
}


