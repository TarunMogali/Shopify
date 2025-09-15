import React from "react";
import { DashboardHeader } from "@/components/dashboard/header";
import { DashboardNav } from "@/components/dashboard/nav";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full flex-col bg-background">
        <div className="flex flex-1">
          <aside className="w-[220px] border-r border-border flex-col hidden md:flex">
            <DashboardNav />
          </aside>
          <div className="flex flex-col flex-1">
            <DashboardHeader />
            <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
              {children}
            </main>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
