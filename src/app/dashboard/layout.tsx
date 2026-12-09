import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function DashboardRoute({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
