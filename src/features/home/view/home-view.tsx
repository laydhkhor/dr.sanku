"use client"

import type { FC } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { NAV_LINKS, SERVICES, TESTIMONIALS } from "../model/home-model";
import { useContactFormViewModel } from "../view-model/home-view-model";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";

const FADE_IN = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const STAGGER_CONTAINER = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const HomeView: FC = () => {
  const { form, state, onSubmit } = useContactFormViewModel();

  return (
    <div className="flex min-h-screen flex-col bg-sky-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-sky-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-600 text-sm font-semibold text-white">
              DS
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold">Dr. Sanku Clinic</span>
              <span className="text-xs text-slate-500">
                Compassionate, evidence‑based care
              </span>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="transition-colors hover:text-sky-700"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="hidden rounded-full px-5 md:inline-flex">
              <a href="#contact">Book Appointment</a>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open navigation menu"
                >
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:max-w-sm">
                <SheetHeader>
                  <SheetTitle>Navigate</SheetTitle>
                </SheetHeader>
                <div className="mt-6 flex flex-col gap-4">
                  {NAV_LINKS.map((link) => (
                    <SheetClose asChild key={link.id}>
                      <a
                        href={`#${link.id}`}
                        className="text-base font-medium text-slate-700 transition-colors hover:text-sky-700"
                      >
                        {link.label}
                      </a>
                    </SheetClose>
                  ))}
                  <SheetClose asChild>
                    <Button asChild className="mt-2 w-full rounded-full">
                      <a href="#contact">Book Appointment</a>
                    </Button>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-4 py-10 md:px-6 md:py-16">
        <section
          id="hero"
          className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center"
        >
          <motion.div
            variants={FADE_IN}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
              PERSONALIZED CARE • MODERN CLINIC
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
              Expert medical care with time to{" "}
              <span className="text-sky-700">really listen</span>.
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              From your first visit to ongoing follow‑ups, you will always have clear
              explanations, thoughtful guidance, and a calm environment focused entirely
              on your wellbeing.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild className="rounded-full px-5">
                <a href="#contact">Book Appointment</a>
              </Button>
              <Button asChild variant="link" className="px-0 text-sky-700">
                <a href="#about">Meet the doctor</a>
              </Button>
              <span className="text-xs text-slate-500">
                Same‑week appointments • In‑clinic &amp; video consults
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={FADE_IN}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mx-auto flex h-64 w-full max-w-sm items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-sky-100 via-sky-50 to-white shadow-sm"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),_transparent_55%)]" />
            <div className="relative flex flex-col items-center gap-2 px-6 text-center">
              <div className="relative h-24 w-24 overflow-hidden rounded-full border border-sky-100 bg-white shadow-sm">
                <Image
                  src="/vercel.svg"
                  alt="Doctor portrait placeholder"
                  fill
                  sizes="96px"
                  className="object-contain p-4"
                />
              </div>
              <p className="text-sm font-semibold text-slate-900">
                Dr. Sanku • MBBS, MD
              </p>
              <p className="text-xs text-slate-500">
                10+ years of experience in internal medicine and preventive care.
              </p>
              <div className="mt-2 flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs text-slate-600 shadow-sm">
                <span className="text-yellow-500">★★★★★</span>
                <span>4.9 rating on Google</span>
              </div>
            </div>
          </motion.div>
        </section>

        <section
          id="about"
          className="grid gap-8 border-y border-sky-100 py-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)]"
        >
          <motion.div
            variants={FADE_IN}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-4"
          >
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
              A calm, unhurried conversation about your health.
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Every appointment is designed so you never feel rushed. We review your
              history, answer questions in simple language, and create a plan you can
              follow confidently at home.
            </p>
            <ul className="grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
              <li className="rounded-xl bg-white/80 p-3 shadow-sm">
                Clear explanations with visual aids and written instructions.
              </li>
              <li className="rounded-xl bg-white/80 p-3 shadow-sm">
                Coordinated lab tests and follow‑up reminders.
              </li>
              <li className="rounded-xl bg-white/80 p-3 shadow-sm">
                Integrative approach across lifestyle, nutrition, and medication.
              </li>
              <li className="rounded-xl bg-white/80 p-3 shadow-sm">
                Secure teleconsults when you cannot visit in person.
              </li>
            </ul>
            <Button variant="outline" className="mt-2 rounded-full border-sky-600 text-sky-700">
              Talk Now
            </Button>
          </motion.div>

          <motion.div
            variants={FADE_IN}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="grid gap-3 text-sm text-slate-600 sm:grid-cols-2"
          >
            <div className="rounded-2xl bg-white/80 p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
                Clinic Hours
              </p>
              <p className="mt-2 text-sm">
                Mon – Sat: <span className="font-semibold">10:00 AM – 7:00 PM</span>
              </p>
              <p className="text-sm">
                Sunday: <span className="font-semibold">On prior request</span>
              </p>
            </div>
            <div className="rounded-2xl bg-white/80 p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
                Location
              </p>
              <p className="mt-2 text-sm">
                Central clinic near metro with easy parking and elevator access.
              </p>
            </div>
            <div className="rounded-2xl bg-white/80 p-4 shadow-sm sm:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
                Emergency
              </p>
              <p className="mt-2 text-sm">
                For urgent or emergency situations, please contact your nearest
                hospital or emergency services immediately. The clinic is not a
                substitute for emergency care.
              </p>
            </div>
          </motion.div>
        </section>

        <section id="services" className="space-y-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                Services tailored to your needs.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                From preventive screenings to chronic‑condition management, every visit
                includes a holistic review of your lifestyle, medications, and goals.
              </p>
            </div>
          </div>
          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-4 md:grid-cols-3"
          >
            {SERVICES.map((service) => (
              <motion.article
                key={service.id}
                variants={FADE_IN}
                className="flex flex-col justify-between rounded-2xl bg-white/90 p-4 shadow-sm ring-1 ring-sky-100"
              >
                <div className="space-y-2">
                  <h3 className="text-base font-semibold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
                <span className="mt-3 text-xs font-medium text-sky-700">
                  30–40 min detailed consultation
                </span>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section id="testimonials" className="space-y-6">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                Patients feel heard here.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Reviews from patients who chose a clinic that explains, reassures, and
                follows through on every detail.
              </p>
            </div>
          </div>
          <motion.div
            variants={STAGGER_CONTAINER}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-4 md:grid-cols-3"
          >
            {TESTIMONIALS.map((testimonial) => (
              <motion.article
                key={testimonial.id}
                variants={FADE_IN}
                className="flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100"
              >
                <div className="mb-2 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-xs font-semibold text-sky-700">
                    {testimonial.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-900">
                      {testimonial.name}
                    </span>
                    <span className="text-xs text-slate-500">
                      {testimonial.source} • {testimonial.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
                <p className="mb-3 text-sm leading-relaxed text-slate-700">
                  “{testimonial.text}”
                </p>
                <div className="mt-auto flex items-center gap-1 text-xs text-yellow-500">
                  <span>★★★★★</span>
                  <span className="text-slate-500">
                    Rated {testimonial.rating.toFixed(1)} out of 5
                  </span>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section
          id="contact"
          className="grid gap-8 rounded-3xl bg-white/95 p-6 shadow-sm ring-1 ring-sky-100 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] md:p-8"
        >
          <motion.div
            variants={FADE_IN}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
              Book your appointment.
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Share a few details and our team will call you back with available time
              slots. For urgent concerns, please call the clinic directly.
            </p>
            <div className="space-y-1 text-sm text-slate-600">
              <p>
                <span className="font-semibold">Phone:</span> +91‑98XX‑XXX‑XXX
              </p>
              <p>
                <span className="font-semibold">Email:</span> care@drsankuclinic.com
              </p>
              <p className="text-xs text-slate-500">
                By submitting this form you agree to be contacted for appointment
                scheduling.
              </p>
            </div>
          </motion.div>

          <motion.form
            onSubmit={onSubmit}
            variants={FADE_IN}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label
                  htmlFor="name"
                  className="text-xs font-semibold uppercase tracking-wide text-slate-700"
                >
                  Full name
                </Label>
                <Input
                  id="name"
                  type="text"
                  {...form.register("name")}
                />
                {form.formState.errors.name && (
                  <p className="text-xs text-red-500">
                    {form.formState.errors.name.message}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="email"
                  className="text-xs font-semibold uppercase tracking-wide text-slate-700"
                >
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...form.register("email")}
                />
                {form.formState.errors.email && (
                  <p className="text-xs text-red-500">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="phone"
                className="text-xs font-semibold uppercase tracking-wide text-slate-700"
              >
                Phone (optional)
              </Label>
              <Input
                id="phone"
                type="tel"
                {...form.register("phone")}
              />
              {form.formState.errors.phone && (
                <p className="text-xs text-red-500">
                  {form.formState.errors.phone.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="message"
                className="text-xs font-semibold uppercase tracking-wide text-slate-700"
              >
                How can we help?
              </Label>
              <Textarea
                id="message"
                rows={4}
                {...form.register("message")}
              />
              {form.formState.errors.message && (
                <p className="text-xs text-red-500">
                  {form.formState.errors.message.message}
                </p>
              )}
            </div>

            {state.error && (
              <p className="text-xs text-red-500">{state.error}</p>
            )}
            {state.isSubmitted && !state.error && (
              <p className="text-xs text-emerald-600">
                Thank you. Our team will reach out with available slots shortly.
              </p>
            )}

            <Button
              type="submit"
              disabled={state.isSubmitting}
              className="w-full rounded-full md:w-auto"
            >
              {state.isSubmitting ? "Sending..." : "Submit request"}
            </Button>
          </motion.form>
        </section>
      </main>

      <footer className="mt-10 bg-sky-900 py-6 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-sm md:flex-row md:items-center md:justify-between md:px-6">
          <p className="font-medium">© {new Date().getFullYear()} Dr. Sanku Clinic.</p>
          <p className="text-xs text-sky-100">
            This site is for informational purposes only and does not replace professional
            medical advice, diagnosis, or emergency care.
          </p>
        </div>
      </footer>
    </div>
  );
};
