import { z } from "zod";

export const ContactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 characters"),
  service: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  company: z.string().optional(),
});

export type ContactFormData = z.infer<typeof ContactFormSchema>;

export const CreateContactUsFormResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.object({
    id: z.string(),
    name: z.string(),
    email: z.string(),
    phone: z.string(),
    service: z.string().optional(),
    message: z.string(),
    company: z.string().optional(),
    createdAt: z.string(),
    updatedAt: z.string(),
  }),
});

export type CreateContactUsFormResponse = z.infer<typeof CreateContactUsFormResponseSchema>;
