"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardProvider, useDashboard } from "@/lib/DashboardContext";
import { useAuth } from "@/lib/AuthContext";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { TopBar } from "@/components/dashboard/TopBar";
import { ToastContainer } from "@/components/dashboard/ToastContainer";
import { BlipzyAiTrigger } from "@/components/dashboard/BlipzyAiTrigger";
import { Loader2 } from "lucide-react";

function ShellContent({ children }: { children: React.ReactNode }) {
  const { sidebarCollapsed, currentWorkspaceId } = useDashboard();
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080B12] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-neon-lime animate-spin" />
        <p className="text-xs font-heading font-medium text-[#94A3B8]">
          Vérification de votre session sécurisée...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FA] flex transition-colors duration-200">
      {/* Dynamic Sidebar */}
      <Sidebar />

      {/* Main Content Area (adapts to collapsed state) */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          sidebarCollapsed ? "lg:pl-20" : "lg:pl-64"
        }`}
      >
        <TopBar />
        <main
          key={currentWorkspaceId || "default-workspace"}
          className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto"
        >
          {children}
        </main>
      </div>

      {/* Floating AI Studio Trigger */}
      <BlipzyAiTrigger />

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
