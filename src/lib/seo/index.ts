import { Metadata } from "next";

export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  type?: string;
  url?: string;
  noindex?: boolean;
}

export function generateMetadata(config: SEOConfig): Metadata {
  const {
    title,
    description,
    keywords,
    image = "/og-image.jpg",
    type = "website",
    url,
    noindex = false,
  } = config;

  const metadata: Metadata = {
    title,
    description,
    keywords: keywords?.join(", "),
    openGraph: {
      title,
      description,
      url: url || "",
      siteName: "Shahid Mehmood Portfolio",
      images: [{ url: image }],
      type: type as any,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: noindex ? { index: false, follow: false } : undefined,
  };

  return metadata;
}

export function generateStructuredData(
  type: "Person" | "Portfolio" | "Service" | "Breadcrumb",
  data: Record<string, any>
) {
  const baseStructure: Record<string, any> = {
    "@context": "https://schema.org",
    ...data,
  };

  if (type === "Person") {
    return {
      "@context": "https://schema.org",
      "@type": "Person",
      name: data.name,
      url: data.url,
      jobTitle: data.jobTitle,
      description: data.description,
      image: data.image,
      sameAs: data.sameAs || [],
    };
  }

  if (type === "Portfolio") {
    return {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: data.name,
      url: data.url,
      description: data.description,
      author: {
        "@type": "Person",
        name: data.author?.name,
      },
    };
  }

  if (type === "Service") {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: data.name,
      description: data.description,
      provider: {
        "@type": "Person",
        name: data.provider?.name,
      },
      areaServed: data.areaServed,
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: data.serviceUrl,
      },
    };
  }

  if (type === "Breadcrumb") {
    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: data.items,
    };
  }

  return baseStructure;
}

export function generatePersonSchema() {
  return generateStructuredData("Person", {
    name: "Shahid Mehmood",
    url: process.env.NEXT_PUBLIC_APP_URL,
    jobTitle: "Full Stack Developer",
    description: "Experienced full-stack developer specializing in modern web applications",
    image: `${process.env.NEXT_PUBLIC_APP_URL}/avatar.jpg`,
    sameAs: [
      "https://github.com/shahid",
      "https://linkedin.com/in/shahid",
    ],
  });
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return generateStructuredData("Breadcrumb", {
    items: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  });
}

export function generatePortfolioSchema() {
  return generateStructuredData("Portfolio", {
    name: "Shahid Mehmood Portfolio",
    url: process.env.NEXT_PUBLIC_APP_URL,
    description: "Portfolio showcasing web and mobile development projects",
  });
}

export function generateServiceSchema(service: {
  name: string;
  description: string;
  price?: number;
}) {
  return generateStructuredData("Service", {
    name: service.name,
    description: service.description,
    provider: {
      name: "Shahid Mehmood",
    },
  });
}


