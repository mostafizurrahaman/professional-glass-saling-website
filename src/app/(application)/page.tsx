"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  Award,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import Header from "@/components/Header";
import HeroSlider from "@/components/hero-slider";
import { AnimatedTrustSection } from "@/components/trust-section";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

gsap.registerPlugin(useGSAP);

import { ChildServiceCard, ParentServiceCard } from "@/components/cards";
import CTAWithOptions from "./cta/cta-with-options";

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const container = useRef<HTMLDivElement>(null);
  const slides = [hero1, hero2, hero3];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".service-card");

      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 80,
          scale: 0.9,
          filter: "blur(10px)",
          transformOrigin: "center center",
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 1,
          stagger: {
            amount: 0.5,
            from: "edges",
            grid: [3, 3], // Adjust based on your grid
            ease: "power3.inOut",
          },
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".services-wrapper",
            start: "top 85%",
            once: false,
            markers: false,
          },
        }
      );

      // Add hover animation
      cards.forEach((card) => {
        gsap.to(card, {
          scale: 1.05,
          duration: 0.3,
          paused: true,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            onEnter: () => gsap.to(card, { scale: 1.02, duration: 0.3 }),
            onLeaveBack: () => gsap.to(card, { scale: 1, duration: 0.3 }),
          },
        });
      });
    },
    { scope: ".services-wrapper" }
  );

  useEffect(() => {});
  const services = [
    {
      title: "Glass Installation",
      description: "Expert installation of all types of glass",
    },
    {
      title: "Shower Enclosures",
      description: "Frameless and framed shower solutions",
    },
    {
      title: "Glass Doors",
      description: "Modern sliding and hinged glass doors",
    },
    {
      title: "Window Repair",
      description: "Fast and reliable window repair services",
    },
    {
      title: "Glass Installation",
      description: "Expert installation of all types of glass",
    },
    {
      title: "Shower Enclosures",
      description: "Frameless and framed shower solutions",
    },
    {
      title: "Glass Doors",
      description: "Modern sliding and hinged glass doors",
    },
    {
      title: "Window Repair",
      description: "Fast and reliable window repair services",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Slider */}
      <HeroSlider />

      {/* Trusted Section */}
      <AnimatedTrustSection />

      {/* Featured Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional glass solutions tailored to your needs
            </p>
          </div>

          <div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            ref={container}
          >
            {services.map((service, index) => (
              <ParentServiceCard
                key={index}
                icon="🧱"
                title="UPVC Works"
                description="Premium-quality, weather-resistant, and soundproof solutions."
                coverImage="/api/placeholder/800/400"
                servicesCount={6}
                addons={["Multi-Locking", "UV-Protected ", "German Hardware"]}
                onExplore={() => console.log("Explore UPVC")}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button
                size="lg"
                className="gradient-primary cursor-pointer text-white border-0"
              >
                View All Services <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <CTAWithOptions />
    </div>
  );
};

export default Index;
