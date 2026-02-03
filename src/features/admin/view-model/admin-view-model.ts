"use client";

import { create } from "zustand";

type AdminSidebarItem = "dashboard" | "appointments" | "patients" | "settings";

type AdminViewState = {
  activeItem: AdminSidebarItem;
  toggleSidebarOpen: () => void;
  setActiveItem: (item: AdminSidebarItem) => void;
  isSidebarOpen: boolean;
};

export const useAdminViewModel = create<AdminViewState>((set) => ({
  activeItem: "dashboard",
  isSidebarOpen: false,
  toggleSidebarOpen: () =>
    set((state) => ({
      isSidebarOpen: !state.isSidebarOpen,
    })),
  setActiveItem: (item) =>
    set({
      activeItem: item,
    }),
}));

