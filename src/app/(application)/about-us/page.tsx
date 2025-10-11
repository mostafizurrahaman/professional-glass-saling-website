import { Award, Users, Target, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">About Glass Sailing</h1>
            <p className="text-xl text-white/90">
              Leading glass installation and repair specialists in Doha with
              over 15 years of excellence
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-4">
                Founded in 2008, Glass Sailing has been at the forefront of
                glass installation and repair services in Doha. Our commitment
                to quality craftsmanship and customer satisfaction has made us
                the preferred choice for residential and commercial clients.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                We specialize in a wide range of glass solutions, from elegant
                shower enclosures to modern glass doors and partitions. Our team
                of skilled professionals uses only the highest quality materials
                and latest techniques to ensure every project exceeds
                expectations.
              </p>
              <p className="text-lg text-muted-foreground">
                With hundreds of satisfied clients and countless successful
                projects, we continue to set the standard for excellence in the
                glass industry.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="glass-card">
                <CardContent className="p-6 text-center">
                  <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold mb-2">500+</div>
                  <p className="text-muted-foreground">Happy Clients</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-6 text-center">
                  <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold mb-2">15+</div>
                  <p className="text-muted-foreground">Years Experience</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="w-12 h-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold mb-2">1000+</div>
                  <p className="text-muted-foreground">Projects Completed</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-6 text-center">
                  <Target className="w-12 h-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold mb-2">100%</div>
                  <p className="text-muted-foreground">Satisfaction Rate</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="glass-card">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide exceptional glass installation and repair services
                  that enhance the beauty, functionality, and value of our
                  clients&apos; properties. We strive to exceed expectations
                  through quality craftsmanship, innovative solutions, and
                  outstanding customer service.
                </p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the most trusted and respected glass solutions provider
                  in the region, known for our commitment to excellence,
                  innovation, and customer satisfaction. We aim to set new
                  standards in the industry while maintaining our core values of
                  integrity and quality.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the difference of working with true professionals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Craftsmanship",
                description:
                  "Our skilled technicians bring years of experience and precision to every project",
              },
              {
                title: "Quality Materials",
                description:
                  "We use only premium glass and materials from trusted suppliers",
              },
              {
                title: "Timely Delivery",
                description:
                  "We respect your time and complete projects on schedule",
              },
              {
                title: "Competitive Pricing",
                description:
                  "Fair and transparent pricing with no hidden costs",
              },
              {
                title: "Customer Support",
                description:
                  "24/7 support to address any concerns or questions",
              },
              {
                title: "Warranty Protection",
                description:
                  "Comprehensive warranty coverage for your peace of mind",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="glass-card hover:shadow-xl transition-shadow"
              >
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
