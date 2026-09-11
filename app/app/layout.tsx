"use client";

import React from "react";
import { DashboardProvider, useDashboard } from "@/lib/DashboardContext";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { TopBar } from "@/components/dashboard/TopBar";
import { ToastContainer } from "@/components/dashboard/ToastContainer";

function ShellContent({ children }: { children: React.ReactNode }) {
  const { sidebarCollapsed } = useDashboard();

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7F2] flex">
      {/* Dynamic Sidebar */}
      <Sidebar />

      {/* Main Content Area (adapts to collapsed state) */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        <TopBar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Global Toast Notifications */}
      <ToastContainer />
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardProvider>
      <ShellContent>{children}</ShellContent>
    </DashboardProvider>
  );
}
