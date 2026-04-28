"use client"

import React, { useState } from 'react';
import { Building2, Ambulance, Clock, User, Heart, ClipboardCheck, LogOut, BellRing, Navigation, Activity, CheckCircle2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";

export default function HospitalDashboard() {
  const { setRole } = useAppStore();
  
  const [incomingPatients] = useState([
    {
      id: "EMS-421",
      unit: "Ambulance Unit 42",
      eta: "3 mins",
      priority: "CRITICAL",
      type: "Cardiac / Trauma",
      summary: "52yo Female, Unconscious. Initial GCS 9. Vital Signs: BP 90/60, HR 125, SpO2 91%. Automobile accident, blunt force trauma.",
      preps: ["Prepare trauma room", "Notify surgery resident", "Cross-match 4 units O-negative blood"]
    },
    {
      id: "EMS-901",
      unit: "Ambulance Unit 09",
      eta: "14 mins",
      priority: "MEDIUM",
      type: "Respiratory",
      summary: "12yo Female, Acute Asthma Attack. GCS 15. Initial albuterol administered. SpO2 stable at 95%.",
      preps: ["Pediatric respiratory kit", "Oxygen standby in Bay 4"]
    }
  ]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-white border-b p-4 flex justify-between items-center shadow-sm sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-xl">
            <Building2 className="text-primary w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-headline font-bold text-primary leading-tight">City General Hospital</h1>
            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Emergency Department Portal</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="border-green-500 text-green-600 bg-green-50 px-3 py-1 flex gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Live System
          </Badge>
          <Button variant="ghost" size="icon" onClick={() => setRole(null)}>
            <LogOut className="w-5 h-5 text-muted-foreground" />
          </Button>
        </div>
      </header>

      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-4 gap-6 overflow-hidden">
        <div className="lg:col-span-3 space-y-6 overflow-y-auto pr-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BellRing className="text-destructive w-6 h-6 animate-bounce" /> 
              <h2 className="text-2xl font-headline font-bold">Incoming Critical Units</h2>
            </div>
            <div className="flex gap-2">
               <Badge className="bg-destructive text-white px-4 py-1">1 Critical</Badge>
               <Badge variant="secondary" className="px-4 py-1">1 Standard</Badge>
            </div>
          </div>

          <div className="space-y-4">
            {incomingPatients.map((patient) => (
              <Card key={patient.id} className={`border-2 transition-all overflow-hidden shadow-lg ${patient.priority === 'CRITICAL' ? 'border-destructive/30 ring-1 ring-destructive/10' : 'border-primary/20'}`}>
                <div className={`p-4 flex flex-row items-center justify-between border-b ${patient.priority === 'CRITICAL' ? 'bg-destructive/5' : 'bg-primary/5'}`}>
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl shadow-sm ${patient.priority === 'CRITICAL' ? 'bg-destructive text-white' : 'bg-primary text-white'}`}>
                      <Ambulance className="w-6 h-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-headline font-bold">{patient.unit}</CardTitle>
                      <p className="text-xs font-bold text-muted-foreground tracking-tighter uppercase">{patient.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-1 text-2xl font-black text-primary mb-1">
                      <Clock className="w-6 h-6" /> {patient.eta}
                    </div>
                    <Badge variant={patient.priority === 'CRITICAL' ? 'destructive' : 'secondary'} className="px-3 uppercase font-black text-[10px]">
                      {patient.priority}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 border-b pb-2">
                      <ClipboardCheck className="w-4 h-4 text-primary" />
                      <h4 className="text-xs font-black uppercase text-muted-foreground tracking-widest">Paramedic Field Summary</h4>
                    </div>
                    <p className="text-sm leading-relaxed font-medium border-l-4 border-primary/20 pl-4 py-2 italic bg-secondary/20 rounded-r-lg">
                      {patient.summary}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Activity className="w-3 h-3" /> Transmitted 2 mins ago via LifeLane AI
                    </div>
                  </div>
                  <div className="bg-primary/5 p-5 rounded-2xl border border-primary/10 shadow-inner flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-4 border-b border-primary/10 pb-2">
                      <Heart className="w-4 h-4 text-primary" />
                      <h4 className="text-xs font-black uppercase text-primary tracking-widest">ER READINESS INSTRUCTIONS</h4>
                    </div>
                    <ul className="text-sm space-y-3 flex-1">
                      {patient.preps.map((prep, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                          <span className="font-semibold text-foreground/80">{prep}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full mt-4 bg-primary hover:bg-primary/90 font-bold">
                      Acknowledge & Confirm Readiness
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="border-2 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-secondary/50 py-3">
              <CardTitle className="text-base font-headline font-bold">ED Resource Status</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-dashed pb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase">Available Bays</span>
                <span className="font-black text-green-600">3 / 12</span>
              </div>
              <div className="flex items-center justify-between border-b border-dashed pb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase">Resuscitation Units</span>
                <span className="font-black text-destructive">1 Available</span>
              </div>
              <div className="flex items-center justify-between border-b border-dashed pb-2">
                <span className="text-xs font-bold text-muted-foreground uppercase">Trauma Team</span>
                <span className="font-black text-primary uppercase text-[10px]">On Standby</span>
              </div>
              <Button variant="outline" className="w-full mt-2 h-10 border-primary/20 font-bold hover:bg-primary/5 text-xs">Update Facility Inventory</Button>
            </CardContent>
          </Card>

          <Card className="border-2 bg-accent/5 rounded-2xl shadow-sm border-accent/10">
             <CardHeader className="py-3">
              <CardTitle className="text-base font-headline font-bold text-accent">Active Coordination</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-4">
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-accent/20">
                <div className="bg-accent p-2 rounded-lg shadow-sm shadow-accent/20">
                  <Navigation className="text-white w-4 h-4" />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-accent">Traffic Control</p>
                  <p className="text-muted-foreground">Main corridor cleared to ED entrance.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-accent/20">
                <div className="bg-primary p-2 rounded-lg shadow-sm shadow-primary/20">
                  <User className="text-white w-4 h-4" />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-primary">Security Dispatch</p>
                  <p className="text-muted-foreground">Ambulance bay cleared for arrival.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}