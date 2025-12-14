import { ReactNode } from "react";
import { generateMetadata } from "@/lib/seo";

export const metadata = generateMetadata({
  title: "Shahid Mehmood - Full Stack Developer",
  description: "The official portfolio for Shahid Mehmood, a full-stack developer specializing in creating modern and high-performance web applications.",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">{children}</main>
    </div>
  );
}

