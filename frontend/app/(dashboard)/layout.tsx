import ProtectedRoute from "@/components/dashboard/ProtectedRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <ProtectedRoute>
      <DashboardShell>
        {children}
      </DashboardShell>
    </ProtectedRoute>
  );
}