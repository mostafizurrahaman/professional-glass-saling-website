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
import { TestimonialsSection } from "@/components/testimonial/testimonial-section";
import GoogleMap from "./map";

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

  const testimonials = [
    {
      id: "1",
      name: "Sarah Johnson",
      role: "CEO",
      company: "TechCorp Inc",
      content:
        "This service has completely transformed how we operate. The team is professional, responsive, and truly cares about our success.",
      avatar: "/avatars/sarah.jpg",
      rating: 5,
    },
    {
      id: "2",
      name: "Michael Chen",
      role: "Product Manager",
      company: "StartupXYZ",
      content:
        "Outstanding experience from start to finish. The attention to detail and commitment to excellence is unmatched in the industry.",
      avatar: "/avatars/michael.jpg",
      rating: 5,
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      role: "Marketing Director",
      company: "Growth Agency",
      content:
        "We've seen incredible results since partnering with them. Their innovative approach and dedication have exceeded all expectations.",
      avatar: "/avatars/emily.jpg",
      rating: 5,
    },
    {
      id: "4",
      name: "David Kim",
      role: "CTO",
      company: "InnovateTech",
      content:
        "The level of expertise and professionalism is remarkable. They delivered beyond what we imagined was possible.",
      avatar: "/avatars/david.jpg",
      rating: 5,
    },
    {
      id: "5",
      name: "Lisa Anderson",
      role: "Founder",
      company: "Creative Studio",
      content:
        "A game-changer for our business. The results speak for themselves, and the journey has been smooth and enjoyable.",
      avatar: "/avatars/lisa.jpg",
      rating: 5,
    },
    {
      id: "6",
      name: "James Wilson",
      role: "Operations Lead",
      company: "Enterprise Solutions",
      content:
        "Exceptional service quality and support. They've become an integral part of our success story.",
      avatar: "/avatars/james.jpg",
      rating: 5,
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
      <TestimonialsSection
        testimonials={testimonials}
        title="What Our Clients Say"
        subtitle="Join thousands of satisfied customers who have transformed their business with our solutions"
        badge="Testimonials"
      />
      <GoogleMap />
    </div>
  );
};

export default Index;
