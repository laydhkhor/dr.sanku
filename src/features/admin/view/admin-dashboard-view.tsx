"use client";

import type { FC } from "react";
import { motion } from "framer-motion";
import { ADMIN_METRICS } from "../model/admin-model";
import { useAdminViewModel } from "../view-model/admin-view-model";

const FADE_IN = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
};

export const AdminDashboardView: FC = () => {
  const { activeItem, isSidebarOpen, toggleSidebarOpen, setActiveItem } =
    useAdminViewModel();

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-50">
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 transform border-r border-slate-800 bg-slate-950/95 px-4 py-4 transition-transform duration-200 ease-out md:static md:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between pb-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-xs font-semibold">
              DS
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold">Dr. Sanku Admin</span>
              <span className="text-[11px] text-slate-400">Clinic dashboard</span>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleSidebarOpen}
            className="md:hidden"
            aria-label="Close sidebar"
          >
            <span className="h-5 w-5 text-slate-400">✕</span>
          </button>
        </div>
        <nav className="space-y-1 text-sm">
          {[
            { id: "dashboard", label: "Overview" },
            { id: "appointments", label: "Appointments" },
            { id: "patients", label: "Patients" },
            { id: "settings", label: "Settings" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item.id as typeof activeItem)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors ${
                activeItem === item.id
                  ? "bg-sky-600/10 text-sky-100"
                  : "text-slate-300 hover:bg-slate-900"
              }`}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col border-slate-800 md:border-l">
        <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 py-3 backdrop-blur md:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleSidebarOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 md:hidden"
              aria-label="Toggle sidebar"
            >
              <span className="h-4 w-4">☰</span>
            </button>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
                Admin
              </p>
              <h1 className="text-base font-semibold text-slate-50">
                Clinic overview
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="hidden sm:inline">Today: Overview</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-[11px] font-semibold">
              AD
            </div>
          </div>
        </header>

        <main className="flex-1 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950 px-4 py-5 md:px-6 md:py-6">
          <motion.section
            variants={FADE_IN}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.4 }}
            className="grid gap-4 md:grid-cols-3"
          >
            {ADMIN_METRICS.map((metric) => (
              <article
                key={metric.id}
                className="rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 shadow-sm"
              >
                <p className="text-xs text-slate-400">{metric.label}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-50">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {metric.trend === "up" && "↑ Improving vs last week"}
                  {metric.trend === "down" && "↓ Slightly lower vs last week"}
                  {metric.trend === "stable" && "• Stable vs last week"}
                </p>
              </article>
            ))}
          </motion.section>

          <motion.section
            variants={FADE_IN}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.45, delay: 0.05 }}
            className="mt-6 grid gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.1fr)]"
          >
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <h2 className="text-sm font-semibold text-slate-100">
                Today&apos;s schedule
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                This is a placeholder list. Wire up your backend or calendar provider
                here.
              </p>
              <ul className="mt-3 space-y-2 text-xs text-slate-300">
                <li className="flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2">
                  <span>10:00 AM • New patient consultation</span>
                  <span className="text-sky-400">Confirmed</span>
                </li>
                <li className="flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2">
                  <span>12:30 PM • Follow‑up – diabetes review</span>
                  <span className="text-amber-400">Awaiting labs</span>
                </li>
                <li className="flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2">
                  <span>5:15 PM • Telehealth – blood pressure check‑in</span>
                  <span className="text-sky-400">Video</span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
              <h2 className="text-sm font-semibold text-slate-100">
                Quick actions
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Use these as entry points for your admin workflows.
              </p>
              <div className="mt-3 grid gap-2 text-xs">
                <button
                  type="button"
                  className="inline-flex w-full items-center justify-between rounded-lg bg-sky-600 px-3 py-2 font-medium text-slate-50 shadow-sm transition-colors hover:bg-sky-500"
                >
                  Add appointment
                  <span>+</span>
                </button>
                <button
                  type="button"
                  className="inline-flex w-full items-center justify-between rounded-lg bg-slate-900 px-3 py-2 font-medium text-slate-100 transition-colors hover:bg-slate-800"
                >
                  Register new patient
                  <span>↗</span>
                </button>
                <button
                  type="button"
                  className="inline-flex w-full items-center justify-between rounded-lg bg-slate-900 px-3 py-2 font-medium text-slate-100 transition-colors hover:bg-slate-800"
                >
                  Configure reminders
                  <span>⚙</span>
                </button>
              </div>
            </div>
          </motion.section>
        </main>
      </div>
    </div>
  );
};

