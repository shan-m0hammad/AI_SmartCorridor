"use client"

import { useAppStore } from "@/lib/store";
import { RoleSelector } from "@/components/RoleSelector";
import CitizenDashboard from "@/components/dashboards/CitizenDashboard";
import EmergencyDashboard from "@/components/dashboards/EmergencyDashboard";
import HospitalDashboard from "@/components/dashboards/HospitalDashboard";
import TrafficDashboard from "@/components/dashboards/TrafficDashboard";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  const { role } = useAppStore();

  if (!role) {
    return (
      <main className="min-h-screen">
        <RoleSelector />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      {role === 'CITIZEN' && <CitizenDashboard />}
      {role === 'EMERGENCY' && <EmergencyDashboard />}
      {role === 'HOSPITAL' && <HospitalDashboard />}
      {role === 'TRAFFIC_OFFICER' && <TrafficDashboard />}
      <Toaster />
    </main>
  );
}