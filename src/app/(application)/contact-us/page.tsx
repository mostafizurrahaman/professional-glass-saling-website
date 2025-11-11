"use client";
import { useState, useEffect } from "react";
import { useForm, Controller, watch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock, Loader2 } from "lucide-react";
import { useSettings } from "@/hooks";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Typography } from "@/components/typography";
import { AsyncSearchableSelect } from "@/components/async-searchable-select";
import { ContactFormData, ContactFormSchema } from "@/api/types/contact.types";
import { createContactUsForm } from "@/api";
import { getAllCategories } from "@/api";
import { getAllServices } from "@/api";
import { MultipleImageUpload } from "@/components/ui/image-uploader";
import type { GalleryImage } from "@/api";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<GalleryImage[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const { data: settings, isLoading } = useSettings();

  // Initialize React Hook Form
  const {
    control,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors, isSubmitting: formSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      fullName: "",
      phoneNumber: "",
      email: "",
      address: "",
      parentCategoryId: "",
      serviceId: "",
      message: "",
      status: "PENDING",
      images: [],
    },
  });

  // Fetch categories for category select
  const fetchCategories = async (searchQuery?: string) => {
    try {
      const response = await getAllCategories({
        search: searchQuery,
        isActive: true,
        limit: 50,
      });
      return {
        data: response.data.map((cat) => ({
          value: cat.id,
          label: cat.name,
        })),
        success: true,
      };
    } catch (error) {
      console.error("Error fetching categories:", error);
      return { data: [], success: true };
    }
  };

  // Fetch services based on selected category
  const fetchServices = async (searchQuery?: string) => {
    console.log('fetchServices called with:', { selectedCategory, searchQuery });
    if (!selectedCategory) {
      console.log('No category selected, returning empty');
      return { data: [], success: true };
    }
    try {
      console.log('Fetching services for category:', selectedCategory);
      const response = await getAllServices({
        search: searchQuery,
        categoryId: selectedCategory,
        isActive: true,
        limit: 50,
      });
      console.log('Services response:', response);
      
      // Check response structure and extract services properly
      let servicesData = [];
      if (response.success && Array.isArray(response.data)) {
        servicesData = response.data;
      } else if (Array.isArray(response.data?.data)) {
        servicesData = response.data.data;
      } else if (Array.isArray(response.data)) {
        servicesData = response.data;
      }
      console.log('Extracted services data:', servicesData);
      
      const options = {
        data: servicesData.filter(service => service).map((service) => ({
          value: service.id,
          label: service.name || `Service ${service.id}`,
        })),
        success: true,
      };
      console.log('Services options:', options);
      return options;
    } catch (error) {
      console.error("Error fetching services:", error);
      return { data: [], success: true };
    }
  };

  // Handle category change
  const handleCategoryChange = (categoryId: string) => {
    console.log('Category changed to:', categoryId);
    setSelectedCategory(categoryId);
    setValue("parentCategoryId", categoryId);
    // Reset service when category changes
    setValue("serviceId", "");
  };

  // Form submission
  const onSubmit = async (values: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const response = await createContactUsForm(values);

      if (response.success) {
        toast.success("Contact form submitted successfully!");
        // Reset form
        reset({
          fullName: "",
          phoneNumber: "",
          email: "",
          address: "",
          parentCategoryId: "",
          serviceId: "",
          message: "",
          status: "PENDING",
          images: [],
        });
        setUploadedImages([]);
        setSelectedCategory("");
      } else {
        toast.error(response.message || "Failed to submit form");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Failed to submit form");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: settings?.officeAddress || "Doha, Qatar",
      description: "Visit our showroom",
    },
    {
      icon: Phone,
      title: "Phone",
      content: settings?.contactPhone || "+974 XXXX XXXX",
      description: "Call us anytime",
    },
    {
      icon: Mail,
      title: "Email",
      content: settings?.contactEmail || "info@glasssailing.com",
      description: "Send us a message",
    },
    {
      icon: Clock,
      title: "Working Hours",
      content: settings?.businessHours?.openingText && settings?.businessHours?.closeText
        ? `${settings.businessHours.openingText} - ${settings.businessHours.closeText}`
        : "Sat - Thu: 8AM - 6PM",
      description: settings?.businessHours?.openingText && settings?.businessHours?.closeText
        ? settings.businessHours.closeText
        : "Friday: Closed",
    },
  ];

  // Skeleton loading state
  if (isLoading) {
    return (
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="py-20 gradient-hero text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-4 animate-pulse">
              <div className="h-16 w-64 mx-auto bg-white/10 rounded-xl"></div>
              <div className="h-6 w-96 mx-auto bg-white/5 rounded-lg"></div>
            </div>
          </div>
        </section>

        {/* Contact Info Cards Skeleton */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="glass-card text-center animate-pulse">
                  <div className="p-6 space-y-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20"></div>
                    <div className="h-6 w-24 mx-auto bg-muted rounded-lg"></div>
                    <div className="h-4 w-32 mx-auto bg-muted rounded-md"></div>
                    <div className="h-3 w-28 mx-auto bg-muted rounded-md"></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form Skeleton */}
              <div>
                <div className="h-10 w-48 bg-muted rounded-lg mb-6 animate-pulse"></div>
                <div className="glass-card animate-pulse">
                  <div className="p-6 space-y-6">
                    <div className="h-10 w-full bg-muted rounded-md"></div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="h-10 w-full bg-muted rounded-md"></div>
                      <div className="h-10 w-full bg-muted rounded-md"></div>
                    </div>
                    <div className="h-10 w-full bg-muted rounded-md"></div>
                    <div className="h-32 w-full bg-muted rounded-md"></div>
                    <div className="h-12 w-full bg-muted rounded-md"></div>
                  </div>
                </div>
              </div>

              {/* Map Skeleton */}
              <div>
                <div className="h-10 w-32 bg-muted rounded-lg mb-6 animate-pulse"></div>
                <div className="glass-card rounded-lg overflow-hidden h-[500px] animate-pulse bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/20 rounded-full mx-auto mb-4"></div>
                    <div className="h-6 w-32 mx-auto bg-muted rounded-lg mb-2"></div>
                    <div className="h-4 w-40 mx-auto bg-muted rounded-md"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  console.log('Contact page render - current state:', { 
  selectedCategory, 
  serviceValue: watch("serviceId"),
  loading: isSubmitting || formSubmitting 
});

return (
    <div className="min-h-screen">{/* Hero Section */}
      <section className="py-20 gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-white/90">
              Get in touch with us for any inquiries or support
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="glass-card text-center">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full gradient-primary mb-4">
                    <info.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{info.title}</h3>
                  <p className="text-foreground font-medium mb-1">
                    {info.content}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {info.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Request a Service</h2>
              <Card className="glass-card">
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                      {/* Personal Information */}
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Full Name */}
                        <div className="space-y-2">
                          <Label htmlFor="fullName">Full Name *</Label>
                          <Controller
                            name="fullName"
                            control={control}
                            render={({ field }) => (
                              <Input
                                {...field}
                                id="fullName"
                                placeholder="Enter your full name"
                                className={errors.fullName ? "border-red-500" : ""}
                              />
                            )}
                          />
                          {errors.fullName && (
                            <p className="text-sm text-red-500">
                              {errors.fullName.message}
                            </p>
                          )}
                        </div>

                        {/* Phone Number */}
                        <div className="space-y-2">
                          <Label htmlFor="phoneNumber">Phone Number *</Label>
                          <Controller
                            name="phoneNumber"
                            control={control}
                            render={({ field }) => (
                              <Input
                                {...field}
                                id="phoneNumber"
                                placeholder="Enter your phone number"
                                className={errors.phoneNumber ? "border-red-500" : ""}
                              />
                            )}
                          />
                          {errors.phoneNumber && (
                            <p className="text-sm text-red-500">
                              {errors.phoneNumber.message}
                            </p>
                          )}
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Controller
                            name="email"
                            control={control}
                            render={({ field }) => (
                              <Input
                                {...field}
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                className={errors.email ? "border-red-500" : ""}
                              />
                            )}
                          />
                          {errors.email && (
                            <p className="text-sm text-red-500">{errors.email.message}</p>
                          )}
                        </div>

                        {/* Address */}
                        <div className="space-y-2">
                          <Label htmlFor="address">Address *</Label>
                          <Controller
                            name="address"
                            control={control}
                            render={({ field }) => (
                              <Input
                                {...field}
                                id="address"
                                placeholder="Enter your address"
                                className={errors.address ? "border-red-500" : ""}
                              />
                            )}
                          />
                          {errors.address && (
                            <p className="text-sm text-red-500">
                              {errors.address.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Service Information */}
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Category */}
                        <div className="space-y-2">
                          <Label htmlFor="category">Category *</Label>
                          <AsyncSearchableSelect
                            placeholder="Select a category"
                            searchPlaceholder="Search categories..."
                            value={selectedCategory}
                            onValueChange={handleCategoryChange}
                            fetchOptions={fetchCategories}
                            className={errors.parentCategoryId ? "border-red-500" : ""}
                          />
                          <Controller
                            name="parentCategoryId"
                            control={control}
                            render={({ field }) => <input type="hidden" {...field} />}
                          />
                          {errors.parentCategoryId && (
                            <p className="text-sm text-red-500">
                              {errors.parentCategoryId.message}
                            </p>
                          )}
                        </div>

                        {/* Service */}
                        <div className="space-y-2">
                          <Label htmlFor="service">Service *</Label>
                          <AsyncSearchableSelect
                            placeholder={selectedCategory ? "Select a service" : "Select a category first"}
                            searchPlaceholder="Search services..."
                            value={watch("serviceId") || ""}
                            onValueChange={(value) => {
                              console.log('Service selected:', value);
                              setValue("serviceId", value);
                            }}
                            fetchOptions={fetchServices}
                            disabled={!selectedCategory}
                            className={errors.serviceId ? "border-red-500" : ""}
                          />
                          <Controller
                            name="serviceId"
                            control={control}
                            render={({ field }) => <input type="hidden" {...field} />}
                          />
                          {errors.serviceId && (
                            <p className="text-sm text-red-500">
                              {errors.serviceId.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <Label htmlFor="message">Your Message *</Label>
                      <Controller
                        name="message"
                        control={control}
                        render={({ field }) => (
                          <Textarea
                            {...field}
                            id="message"
                            placeholder="Tell us about your requirements..."
                            rows={4}
                            className={errors.message ? "border-red-500" : ""}
                          />
                        )}
                      />
                      {errors.message && (
                        <p className="text-sm text-red-500">{errors.message.message}</p>
                      )}
                    </div>

                    <MultipleImageUpload
                      onImagesChange={(images) => {
                        const galleryImages: GalleryImage[] = images.map(img => ({
                          id: img.id,
                          url: img.url,
                          publicId: img.publicId,
                          altText: img.altText,
                          width: img.width,
                          height: img.height,
                          format: img.format,
                        }));
                        setUploadedImages(galleryImages);
                        setValue(
                          "images",
                          images.map((img) => img.url)
                        );
                      }}
                      initialImages={uploadedImages.map(img => ({
                        id: img.id,
                        url: img.url,
                        publicId: img.publicId,
                        altText: img.altText,
                        width: img.width,
                        height: img.height,
                        format: img.format,
                        size: 0,
                        folder: "contact-forms"
                      }))}
                      maxImages={5}
                      maxSizeMB={5}
                      folder="contact-forms"
                      title="Attach Images (Optional)"
                      description="PNG, JPG, GIF up to 5MB each"
                    />

                  {/* Submit Button */}
                  <div className="flex gap-4 pt-4">
                    <Button type="submit" className="flex-1" disabled={isSubmitting || formSubmitting}>
                      {(isSubmitting || formSubmitting) ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Submit Request"
                      )}
                    </Button>
                  </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Map Placeholder */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Find Us</h2>
              <div className="glass-card rounded-lg overflow-hidden h-[500px] flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                <div className="text-center p-8">
                  <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Location Map</h3>
                  <p className="text-muted-foreground">
                    Visit our showroom at {settings?.officeAddress || "Doha"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
