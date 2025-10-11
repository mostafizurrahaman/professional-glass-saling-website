"use client";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "shower", label: "Shower Enclosures" },
    { id: "doors", label: "Glass Doors" },
    { id: "railings", label: "Railings" },
    { id: "windows", label: "Windows" },
  ];

  const projects = [
    {
      id: 1,
      category: "shower",
      title: "Frameless Shower Enclosure",
      description: "Modern bathroom transformation",
    },
    {
      id: 2,
      category: "doors",
      title: "Sliding Glass Door",
      description: "Contemporary entrance solution",
    },
    {
      id: 3,
      category: "railings",
      title: "Balcony Glass Railing",
      description: "Sleek safety solution",
    },
    {
      id: 4,
      category: "windows",
      title: "Large Window Installation",
      description: "Panoramic views",
    },
    {
      id: 5,
      category: "shower",
      title: "Custom Shower Design",
      description: "Luxury bathroom suite",
    },
    {
      id: 6,
      category: "doors",
      title: "French Glass Doors",
      description: "Elegant interior doors",
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Our Gallery</h1>
            <p className="text-xl text-white/90">
              Explore our portfolio of completed projects and see the quality of
              our work
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-card sticky top-16 z-40 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                variant={activeFilter === cat.id ? "default" : "outline"}
                className={
                  activeFilter === cat.id
                    ? "gradient-primary text-white border-0"
                    : ""
                }
              >
                {cat.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Card
                key={project.id}
                className="glass-card overflow-hidden group cursor-pointer hover:shadow-xl transition-all"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <h3 className="text-xl font-bold mb-2">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                No projects found in this category
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Inspired by Our Work?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let us create something beautiful for your space too
          </p>
          <Button size="lg" className="gradient-primary text-white border-0">
            Get Your Free Quote
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
