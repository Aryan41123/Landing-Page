import { z } from "zod";

export const leadFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  company: z.string().min(2, { message: "Company name is required." }),
  phone: z.string().optional(),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;
