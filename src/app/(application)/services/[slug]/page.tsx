"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useParams } from "next/navigation";

const ServiceDetail = () => {
  const { slug } = useParams();

  const serviceData: Record<string, any> = {
    "glass-installation": {
      title: "Glass Installation Services",
      description:
        "Professional glass installation services for residential and commercial properties. Our expert team handles everything from windows to large-scale commercial glazing projects with precision and care.",
      benefits: [
        "Professional measurement and fitting",
        "High-quality materials",
        "Expert installation team",
        "Clean and efficient work",
        "Warranty coverage",
        "Post-installation support",
      ],
      process: [
        "Initial consultation and measurement",
        "Custom glass fabrication",
        "Professional installation",
        "Quality inspection and cleanup",
      ],
    },
    "shower-enclosures": {
      title: "Shower Enclosure Installation",
      description:
        "Transform your bathroom with our premium shower enclosure solutions. From frameless glass showers to custom-designed enclosures, we create beautiful and functional spaces.",
      benefits: [
        "Frameless and framed options",
        "Custom designs to fit any space",
        "Premium quality glass",
        "Water-tight sealing",
        "Modern hardware finishes",
        "Professional installation",
      ],
      process: [
        "Bathroom assessment",
        "Design consultation",
        "Custom fabrication",
        "Expert installation",
      ],
    },
    "glass-doors": {
      title: "Glass Door Solutions",
      description:
        "Enhance your property with modern glass doors. We specialize in sliding glass doors, hinged doors, and French doors for both interior and exterior applications.",
      benefits: [
        "Sliding and hinged options",
        "Interior and exterior solutions",
        "Energy-efficient glass",
        "Security features",
        "Custom sizes available",
        "Professional installation",
      ],
      process: [
        "Site evaluation",
        "Door selection and design",
        "Precision manufacturing",
        "Professional installation",
      ],
    },
    "window-repair": {
      title: "Window Repair Services",
      description:
        "Fast and reliable window repair services to restore functionality and appearance. We handle everything from minor cracks to complete glass replacement.",
      benefits: [
        "Same-day service available",
        "Crack repair specialists",
        "Complete glass replacement",
        "Seal restoration",
        "Energy efficiency improvement",
        "Warranty on repairs",
      ],
      process: [
        "Damage assessment",
        "Repair recommendation",
        "Glass replacement if needed",
        "Final inspection and cleanup",
      ],
    },
    "glass-railings": {
      title: "Glass Railing Systems",
      description:
        "Premium glass railing solutions for balconies, stairs, and terraces. Combining safety with stunning aesthetics for modern spaces.",
      benefits: [
        "Unobstructed views",
        "Tempered safety glass",
        "Stainless steel hardware",
        "Custom designs",
        "Weather resistant",
        "Building code compliant",
      ],
      process: [
        "Site measurement",
        "Design and engineering",
        "Custom fabrication",
        "Professional installation",
      ],
    },
    splashbacks: {
      title: "Glass Splashback Installation",
      description:
        "Protect and beautify your kitchen or bathroom with custom glass splashbacks. Available in a wide range of colors and finishes to match your décor.",
      benefits: [
        "Custom colors available",
        "Easy to clean",
        "Heat resistant",
        "Hygienic surface",
        "Modern aesthetic",
        "Durable and long-lasting",
      ],
      process: [
        "Area measurement",
        "Color selection",
        "Glass preparation",
        "Professional installation",
      ],
    },
  };

  const service =
    serviceData[(slug as string) || ""] || serviceData["glass-installation"];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <Link
            href="/services"
            className="inline-flex items-center text-white/90 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Services
          </Link>
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">{service.title}</h1>
            <p className="text-xl text-white/90">{service.description}</p>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Benefits */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Service Benefits</h2>
              <div className="space-y-4">
                {service.benefits.map((benefit: string, index: number) => (
                  <div key={index} className="flex items-start">
                    <Check className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Process</h2>
              <div className="space-y-6">
                {service.process.map((step: string, index: number) => (
                  <Card key={index} className="glass-card">
                    <CardContent className="p-6">
                      <div className="flex items-start">
                        <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold mr-4 flex-shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-lg font-medium">{step}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation and quote
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/get-quotation">
              <Button
                size="lg"
                className="gradient-primary text-white border-0"
              >
                Get Free Quote
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
