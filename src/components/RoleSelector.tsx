"use client"

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Ambulance, Building2, ShieldAlert } from "lucide-react";
import { useAppStore, UserRole } from "@/lib/store";

export function RoleSelector() {
  const { setRole } = useAppStore();

  const roles = [
    { id: 'CITIZEN' as UserRole, title: 'Normal Citizen', description: 'Traffic guides and route advisories', icon: User },
    { id: 'EMERGENCY' as UserRole, title: 'Emergency Vehicle', description: 'Ambulance or Fire Truck dispatch', icon: Ambulance },
    { id: 'HOSPITAL' as UserRole, title: 'Hospital Staff', description: 'Receive patient alerts and readiness', icon: Building2 },
    { id: 'TRAFFIC_OFFICER' as UserRole, title: 'Traffic Officer', description: 'Clear paths for emergency vehicles', icon: ShieldAlert },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <Card className="w-full max-w-2xl border-2 shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline font-bold text-primary">Identify Your Role</CardTitle>
          <CardDescription className="text-lg">Select how you will be using LifeLane AI today</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {roles.map((role) => (
            <Button
              key={role.id}
              variant="outline"
              className="h-auto flex flex-col items-center p-6 gap-3 border-2 hover:border-primary hover:bg-secondary/50 transition-all"
              onClick={() => setRole(role.id)}
            >
              <role.icon className="w-10 h-10 text-primary" />
              <div className="text-center">
                <p className="font-headline font-semibold text-lg">{role.title}</p>
                <p className="text-sm text-muted-foreground whitespace-normal">{role.description}</p>
              </div>
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}