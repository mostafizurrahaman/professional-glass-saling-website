import Link from "next/link";
import {
  ArrowRight,
  Bath,
  DoorOpen,
  Home,
  Shield,
  Square,
  Droplet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Typography } from "@/components/typography";

const Services = () => {
  const services = [
    {
      slug: "glass-installation",
      title: "Glass Installation",
      icon: Home,
      description:
        "Professional installation of all types of glass for residential and commercial properties. From windows to partitions, we ensure perfect fit and finish.",
      features: [
        "Window Installation",
        "Glass Partitions",
        "Commercial Glazing",
      ],
    },
    {
      slug: "shower-enclosures",
      title: "Shower Enclosures",
      icon: Bath,
      description:
        "Transform your bathroom with elegant frameless or framed shower enclosures. Custom designs to fit any space and style.",
      features: ["Frameless Showers", "Framed Enclosures", "Custom Designs"],
    },
    {
      slug: "glass-doors",
      title: "Glass Doors",
      icon: DoorOpen,
      description:
        "Modern sliding and hinged glass doors for both interior and exterior applications. Enhance your space with contemporary elegance.",
      features: ["Sliding Doors", "Hinged Doors", "French Doors"],
    },
    {
      slug: "window-repair",
      title: "Window Repair",
      icon: Shield,
      description:
        "Fast and reliable window repair services. We fix cracks, replace damaged glass, and restore functionality to your windows.",
      features: ["Crack Repair", "Glass Replacement", "Seal Restoration"],
    },
    {
      slug: "glass-railings",
      title: "Glass Railings",
      icon: Square,
      description:
        "Stunning glass railing systems for balconies, stairs, and terraces. Safety meets aesthetics with our premium solutions.",
      features: ["Balcony Railings", "Staircase Glass", "Terrace Solutions"],
    },
    {
      slug: "splashbacks",
      title: "Glass Splashbacks",
      icon: Droplet,
      description:
        "Protect and beautify your kitchen or bathroom with custom glass splashbacks. Available in various colors and finishes.",
      features: ["Kitchen Splashbacks", "Bathroom Glass", "Custom Colors"],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Typography variant="Bold_H1" className="text-5xl mb-6 text-white">
              Our Services
            </Typography>
            <Typography variant="Regular_H4" className="text-xl text-white/90">
              Comprehensive glass solutions for every need. Professional
              installation, repair, and custom design services.
            </Typography>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card
                key={service.slug}
                className="glass-card hover:shadow-xl transition-all group"
              >
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-primary mb-6 group-hover:scale-110 transition-transform">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <Typography variant="Bold_H3" className="text-2xl mb-4">
                    {service.title}
                  </Typography>
                  <Typography variant="Regular_H6" className="text-muted-foreground mb-6">
                    {service.description}
                  </Typography>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center text-sm text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Link href={`/services/${service.slug}`} className="w-full">
                    <Button className="w-full gradient-primary text-white border-0 group-hover:opacity-90">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 text-center">
          <Typography variant="Bold_H2" className="text-4xl mb-4">
            Need a Custom Solution?
          </Typography>
          <Typography variant="Regular_H4" className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Every project is unique. Contact us to discuss your specific
            requirements and get a personalized quote.
          </Typography>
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

export default Services;
