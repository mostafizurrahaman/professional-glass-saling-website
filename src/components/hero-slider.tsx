"use client";
import { useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import PrimaryButton from "./buttons/primary-button";
import { Typography } from "./typography";
import SecondaryButton from "./buttons/secondary-button";
import HeroSliderSkeleton from "./sekeletons/hero-slider";

interface SlideContent {
  id: number;
  image: StaticImageData | string;
  title: string;
  description: string;
  primaryButton: {
    text: string;
    link: string;
  };
  secondaryButton: {
    text: string;
    link: string;
  };
}

interface HeroSliderProps {
  slides?: SlideContent[];
  autoPlayInterval?: number;
}

const defaultSlides: SlideContent[] = [
  {
    id: 1,
    image: hero1,
    title: "Transform Your Space with Premium Glass",
    description:
      "From modern glass doors to heavy-duty aluminium frames — we deliver quality craftsmanship built to last.",
    primaryButton: {
      text: "Get Free Measurement",
      link: "/get-quotation",
    },
    secondaryButton: {
      text: "See Our Projects",
      link: "/services",
    },
  },
  {
    id: 2,
    image: hero2,
    title: "Custom Glass Solutions for Every Need",
    description:
      "Expert installation of shower enclosures, partitions, and decorative glass that combines beauty with functionality.",
    primaryButton: {
      text: "Explore Solutions",
      link: "/services",
    },
    secondaryButton: {
      text: "View Gallery",
      link: "/gallery",
    },
  },
  {
    id: 3,
    image: hero3,
    title: "Professional Installation & Support",
    description:
      "Trusted by homeowners and businesses. Our experienced team ensures perfect installation every time.",
    primaryButton: {
      text: "Contact Us Today",
      link: "/contact",
    },
    secondaryButton: {
      text: "Our Services",
      link: "/services",
    },
  },
  {
    id: 3,
    image: hero3,
    title: "Professional Installation & Support",
    description:
      "Trusted by homeowners and businesses. Our experienced team ensures perfect installation every time.",
    primaryButton: {
      text: "Contact Us Today",
      link: "/contact",
    },
    secondaryButton: {
      text: "Our Services",
      link: "/services",
    },
  },
];

const HeroSlider = ({
  slides = defaultSlides,
  autoPlayInterval = 5000,
}: HeroSliderProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [slides.length, autoPlayInterval]);

  // if (currentSlide == 0) {
  //   return <HeroSliderSkeleton />;
  // }

  return (
    <section className="relative h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            priority={index === 0}
          />
          {/* <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" /> */}
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80  dark:from-background/70 to-foreground/30 dark:to-background/30" />
        </div>
      ))}

      <div className="relative h-full container mx-auto px-4 flex items-center">
        <div className="max-w-2xl animate-slide-up space-y-6">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`transition-opacity duration-500 ${
                index === currentSlide ? "opacity-100" : "opacity-0 absolute"
              }`}
            >
              <Typography
                variant="Bold_H1"
                className="text-4xl md:text-5xl !mb-6 block text-primary-foreground md:!leading-[1.3]"
              >
                {slide.title}
              </Typography>
              <Typography
                variant="Regular_H4"
                className="text-primary-foreground/90 mb-6"
              >
                {slide.description}
              </Typography>

              <div className="flex flex-wrap gap-4">
                <PrimaryButton
                  btnText={slide.primaryButton.text}
                  icon={<ArrowRight />}
                  onClick={() => router.push(slide.primaryButton.link)}
                />

                <SecondaryButton
                  btnText={slide.secondaryButton.text}
                  onClick={() => router.push(slide.secondaryButton.link)}
                  variant="outline"
                  size="lg"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slider Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              index === currentSlide
                ? "bg-primary-foreground w-8"
                : "bg-primary-foreground/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
