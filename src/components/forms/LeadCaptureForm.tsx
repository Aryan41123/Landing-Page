"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadFormSchema, type LeadFormValues } from "@/lib/validations";
import { submitLead } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Loader2, CheckCircle2 } from "lucide-react";

export function LeadCaptureForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
  });

  const onSubmit = async (data: LeadFormValues) => {
    setIsSubmitting(true);
    setErrorMsg("");
    try {
      await submitLead(data);
      setIsSuccess(true);
    } catch (error) {
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center space-y-4 bg-green-50 rounded-lg border border-green-200">
        <CheckCircle2 className="h-12 w-12 text-green-600" />
        <h3 className="text-xl font-semibold text-green-900">Thank you!</h3>
        <p className="text-green-700">
          We&apos;ve received your request and will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {errorMsg && (
        <div className="p-3 text-sm text-red-600 bg-red-50 rounded-md border border-red-200">
          {errorMsg}
        </div>
      )}
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium text-slate-700">Name <span className="text-red-500">*</span></label>
        <Input id="name" placeholder="John Doe" {...register("name")} />
        {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
      </div>
      
      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-slate-700">Work Email <span className="text-red-500">*</span></label>
        <Input id="email" type="email" placeholder="john@company.com" {...register("email")} />
        {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
      </div>
      
      <div className="space-y-2">
        <label htmlFor="company" className="text-sm font-medium text-slate-700">Company Name <span className="text-red-500">*</span></label>
        <Input id="company" placeholder="Acme Inc." {...register("company")} />
        {errors.company && <p className="text-sm text-red-500">{errors.company.message}</p>}
      </div>
      
      <div className="space-y-2">
        <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone (Optional)</label>
        <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" {...register("phone")} />
      </div>

      <Button type="submit" className="w-full h-12 text-base mt-6" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Submitting...
          </>
        ) : (
          "Request Information"
        )}
      </Button>
    </form>
  );
}
