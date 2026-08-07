"use client";

import Sidebar from "@/components/dashboard/Sidebar";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
interface DashboardShellProps {
  children: React.ReactNode;
}

const DashboardShell = ({
  children,
}: DashboardShellProps) => {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-zinc-950">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex min-h-screen flex-1 flex-col">
          {/* Navbar */}
          <DashboardNavbar />

          {/* Page */}

          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardShell;