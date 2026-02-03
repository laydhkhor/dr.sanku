"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { create } from "zustand";
import { z } from "zod";
import type { ContactFormValues } from "../model/home-model";

const CONTACT_SCHEMA = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email."),
  phone: z
    .string()
    .optional()
    .refine(
      (value) => !value || /^[0-9+\-\s()]{7,15}$/.test(value),
      "Please enter a valid phone number."
    ),
  message: z.string().min(10, "Please share a brief description of your concern."),
});

type ContactFormState = {
  isSubmitting: boolean;
  isSubmitted: boolean;
  error?: string;
  setSubmitting: (value: boolean) => void;
  setSubmitted: (value: boolean) => void;
  setError: (value?: string) => void;
};

const useContactFormStore = create<ContactFormState>((set) => ({
  isSubmitting: false,
  isSubmitted: false,
  error: undefined,
  setSubmitting: (value) => set({ isSubmitting: value }),
  setSubmitted: (value) => set({ isSubmitted: value }),
  setError: (value) => set({ error: value }),
}));

export const useContactFormViewModel = () => {
  const { isSubmitting, isSubmitted, error, setSubmitting, setSubmitted, setError } =
    useContactFormStore();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(CONTACT_SCHEMA),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
    mode: "onBlur",
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      setError(undefined);
      setSubmitting(true);
      // This is intentionally backend‑compatible and side‑effect free.
      // Replace with a real API call, e.g. await sendContactForm(values)
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSubmitted(true);
      form.reset(values);
    } catch (submissionError) {
      setError("Something went wrong while submitting the form. Please try again.");
    } finally {
      setSubmitting(false);
    }
  });

  const state = useMemo(
    () => ({
      isSubmitting,
      isSubmitted,
      error,
    }),
    [isSubmitting, isSubmitted, error]
  );

  return {
    form,
    state,
    onSubmit,
  };
};

