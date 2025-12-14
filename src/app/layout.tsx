import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import ChatWidget from "@/components/chat/ChatWidget";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { generateMetadata, generatePersonSchema } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = generateMetadata({
  title: "Shahid Mehmood - Full Stack Developer",
  description:
    "The official portfolio for Shahid Mehmood, a full-stack developer specializing in creating modern and high-performance web applications.",
  url: process.env.NEXT_PUBLIC_APP_URL,
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = generatePersonSchema();

  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
          />
        </head>
        <body className={inter.className}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <ChatWidget />
          </ThemeProvider>
          <GoogleAnalytics />
          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  );
}

