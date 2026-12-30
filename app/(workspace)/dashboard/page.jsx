import { Suspense } from "react";
import { Dashboard } from "@/app/(workspace)/dashboard/dashboard";
import { DashboardSkeleton } from "@/app/(workspace)/dashboard/dashboard-skeleton";

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard />
    </Suspense>
  );
}
