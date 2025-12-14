'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import StructuredData from '@/components/seo/StructuredData';
import { trackPageView } from '@/lib/analytics';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import FadeIn from '@/components/animations/FadeIn';
import SlideIn from '@/components/animations/SlideIn';
import HeroScene from '@/components/3d/HeroScene';
import { 
  Code2, 
  Smartphone, 
  Palette, 
  ShoppingCart,
  CheckCircle2,
  Star,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { generateMetadata, generatePortfolioSchema, generateServiceSchema } from '@/lib/seo';
import { Metadata } from 'next';



export default function HomePage() {
  useEffect(() => {
    // Track page view
    trackPageView(window.location.pathname, "Home");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fadeInUp");
        }
      });
    });

    document.querySelectorAll(".animate-on-scroll").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const services = [
    { icon: <Code2 />, title: "Web Development", description: "Modern websites built with cutting-edge technologies" },
    { icon: <Smartphone />, title: "Mobile Apps", description: "iOS and Android applications" },
    { icon: <Palette />, title: "UI/UX Design", description: "Beautiful, user-friendly designs" },
    { icon: <ShoppingCart />, title: "E-commerce", description: "Online stores that convert" },
  ];

  const projects = [
    { id: 1, title: "E-commerce Platform", category: "Web", image: "/api/placeholder/300/200" },
    { id: 2, title: "Task Management App", category: "Mobile", image: "/api/placeholder/300/200" },
    { id: 3, title: "Portfolio Website", category: "Web", image: "/api/placeholder/300/200" },
  ];

  const portfolioSchema = generatePortfolioSchema();
  const serviceSchema = services.map(service => generateServiceSchema(service));

  return (
    <>
      <StructuredData
        type="Person"
        data={{
          name: "Shahid Mehmood",
          url: process.env.NEXT_PUBLIC_APP_URL,
          jobTitle: "Full Stack Developer",
          description: "Experienced full-stack developer specializing in modern web applications",
          image: `${process.env.NEXT_PUBLIC_APP_URL}/avatar.jpg`,
        }}
      />
      <StructuredData type="Portfolio" data={portfolioSchema} />
      {serviceSchema.map((schema, index) => (
        <StructuredData key={index} type="Service" data={schema} />
      ))}
      <div className="space-y-0">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />
        <div className="relative z-10 text-center px-6 space-y-8">
          <FadeIn>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-6xl md:text-8xl font-bold mb-4"
            >
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Shahid Mehmood
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl md:text-4xl text-muted-foreground mb-8"
            >
              Full Stack Developer & Designer
            </motion.p>
          </FadeIn>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex gap-4 justify-center"
          >
            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/projects">View My Work</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8">
              <Link href="/contact">Hire Me</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-6 h-10 border-2 rounded-full border-foreground flex justify-center">
              <div className="w-1.5 h-3 bg-foreground rounded-full mt-2 animate-bounce" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container mx-auto space-y-12">
          <FadeIn>
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">Services</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                I offer a complete range of web and mobile development services
              </p>
            </div>
          </FadeIn>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <SlideIn key={index} delay={index * 0.1}>
                <Card className="hover:shadow-lg transition-shadow group">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                </Card>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 px-6">
        <div className="container mx-auto space-y-12">
          <FadeIn>
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">Featured Projects</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                A selection of my recent work
              </p>
            </div>
          </FadeIn>

          import Image from "next/image";

// ... inside the component

          <div className="grid gap-8 md:grid-cols-3">
            {projects.map((project, index) => (
              <SlideIn key={project.id} delay={index * 0.1}>
                <Card className="overflow-hidden group cursor-pointer">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`Screenshot of ${project.title}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <Button variant="secondary">View Project</Button>
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle>{project.title}</CardTitle>
                      <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">{project.category}</span>
                    </div>
                  </CardHeader>
                </Card>
              </SlideIn>
            ))}
          </div>

          <div className="text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/projects">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-primary/5">
        <div className="container mx-auto">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { value: "300+", label: "Projects Completed" },
              { value: "150+", label: "Happy Clients" },
              { value: "5+", label: "Years Experience" },
              { value: "50+", label: "Technologies" },
            ].map((stat, index) => (
              <SlideIn key={index} delay={index * 0.1}>
                <div className="text-center">
                  <h3 className="text-5xl font-bold text-primary mb-2">{stat.value}</h3>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto text-center space-y-8">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold">Ready to Start Your Project?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Let's work together to bring your ideas to life
            </p>
            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/contact">Get In Touch</Link>
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>
    </>
  );
}
