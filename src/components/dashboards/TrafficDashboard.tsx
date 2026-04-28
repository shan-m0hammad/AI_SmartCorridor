"use client"

import React, { useState, useEffect } from 'react';
import { ShieldAlert, Ambulance, Flame, MapPin, Navigation, Info, LogOut, CheckCircle2, AlertCircle, Clock, ShieldCheck, Siren } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";
import Image from 'next/image';
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function TrafficDashboard() {
  const { setRole } = useAppStore();
  const [activeAlerts, setActiveAlerts] = useState([
    {
      id: "T-001",
      unit: "Ambulance Unit 42",
      type: "EMS",
      priority: "HIGH",
      location: "Intersection 3rd & Main",
      eta: "2 mins",
      action: "Clear left emergency lane immediately. Force-stop cross-traffic at 4th Ave.",
      status: "Approaching"
    },
    {
      id: "T-002",
      unit: "Fire Squad 7",
      type: "FIRE",
      priority: "CRITICAL",
      location: "Industrial Corridor Gate 4",
      eta: "5 mins",
      action: "Redirect heavy haulers at Industrial Pkwy. Secure hydrant access points.",
      status: "En Route"
    }
  ]);

  // Simulating the "notified every 5-6 seconds" requirement with a simple tick
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setTick(t => t + 1);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const mapImg = PlaceHolderImages.find(i => i.id === 'map-placeholder');

  return (
    <div className="min-h-screen bg-background flex flex-col">
       <header className="bg-accent text-white p-4 flex justify-between items-center shadow-lg sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-xl">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-headline font-bold leading-tight">Traffic Command</h1>
            <p className="text-[10px] opacity-80 uppercase tracking-widest font-bold">Sector Alpha Operations</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-[10px] bg-white/20 px-3 py-1 rounded-full uppercase font-black tracking-widest">
            <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" /> Live Monitoring [Sync: {tick}]
          </div>
          <Button variant="ghost" size="icon" onClick={() => setRole(null)}>
            <LogOut className="text-white w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden p-6 gap-6">
        <div className="lg:flex-[2] space-y-6 overflow-y-auto pr-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Siren className="text-accent w-7 h-7 animate-pulse" />
              <h2 className="text-2xl font-headline font-bold">Active Corridor Alerts</h2>
            </div>
            <Badge variant="outline" className="border-accent text-accent px-4 py-1 font-bold">2 Priority Dispatches</Badge>
          </div>

          <div className="space-y-4">
            {activeAlerts.map((alert) => (
              <Card key={alert.id} className={`border-2 transition-all shadow-xl overflow-hidden ${alert.priority === 'CRITICAL' ? 'border-destructive ring-1 ring-destructive/10' : 'border-accent/30'}`}>
                <div className={`p-4 flex items-center justify-between border-b ${alert.priority === 'CRITICAL' ? 'bg-destructive text-white' : 'bg-accent/5'}`}>
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl shadow-sm ${alert.priority === 'CRITICAL' ? 'bg-white/20' : 'bg-accent text-white'}`}>
                      {alert.type === 'EMS' ? <Ambulance className="w-6 h-6" /> : <Flame className="w-6 h-6" />}
                    </div>
                    <div>
                      <span className={`font-black font-headline text-lg ${alert.priority === 'CRITICAL' ? 'text-white' : 'text-accent'}`}>{alert.unit}</span>
                      <p className={`text-[10px] uppercase font-black tracking-widest ${alert.priority === 'CRITICAL' ? 'text-white/80' : 'text-muted-foreground'}`}>{alert.type} DISPATCH</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className={`flex items-center gap-1 text-2xl font-black ${alert.priority === 'CRITICAL' ? 'text-white' : 'text-primary'}`}>
                       <Clock className="w-6 h-6" /> {alert.eta}
                    </div>
                    <p className={`text-[10px] uppercase font-black ${alert.priority === 'CRITICAL' ? 'text-white/70' : 'text-muted-foreground'}`}>Estimated Arrival</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-8 space-y-4">
                      <div>
                        <p className="text-[10px] font-black uppercase text-muted-foreground mb-1 tracking-widest">Active Interaction Point</p>
                        <p className="text-xl font-headline font-bold mb-3 flex items-center gap-2">
                          <MapPin className="text-accent w-6 h-6" /> {alert.location}
                        </p>
                      </div>
                      <div className="bg-accent/5 p-4 rounded-2xl border-2 border-accent/10 shadow-inner">
                        <p className="text-[10px] font-black text-accent uppercase mb-2 tracking-widest">Required Field Action:</p>
                        <p className="text-sm font-bold leading-relaxed text-foreground/80 border-l-4 border-accent pl-4 py-1">
                          {alert.action}
                        </p>
                      </div>
                    </div>
                    <div className="md:col-span-4 flex flex-col gap-3 justify-center">
                      <Button className="h-14 bg-green-600 hover:bg-green-700 text-white font-black text-sm uppercase shadow-lg shadow-green-600/20 rounded-xl">
                        <CheckCircle2 className="mr-2 h-5 w-5" /> Path Cleared
                      </Button>
                      <Button variant="outline" className="h-12 text-accent border-accent/30 font-bold text-xs uppercase hover:bg-accent/5 rounded-xl">
                        <Navigation className="mr-2 h-4 w-4" /> Signal Override
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="lg:flex-[3] flex flex-col gap-6">
          <Card className="flex-1 overflow-hidden border-2 relative rounded-3xl shadow-2xl">
            <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border-2 border-accent/10 shadow-lg flex items-center gap-3">
              <div className="bg-accent p-1.5 rounded-lg">
                <Navigation className="w-4 h-4 text-white" />
              </div>
              <p className="text-xs font-black uppercase text-accent tracking-tighter">Corridor Surveillance Alpha</p>
            </div>
            {mapImg?.imageUrl && (
              <Image 
                src={mapImg.imageUrl} 
                alt="Sector Map" 
                fill 
                className="object-cover"
                data-ai-hint="city map"
              />
            )}
            <div className="absolute top-1/2 left-1/3 w-10 h-10 bg-accent rounded-full border-4 border-white shadow-2xl animate-bounce flex items-center justify-center">
              <Ambulance className="text-white w-5 h-5" />
            </div>
            
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-2xl border-2 border-accent/10">
               <div className="flex items-center justify-between text-[10px] font-black uppercase text-muted-foreground mb-3 tracking-widest">
                  <span>Sector Flow Density</span>
                  <span className="text-accent">82% Clear Corridor</span>
               </div>
               <div className="w-full bg-secondary h-3 rounded-full overflow-hidden border">
                  <div className="bg-green-500 h-full w-[82%] shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
               </div>
            </div>
          </Card>

          <Card className="border-2 shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="bg-accent/5 py-3 border-b border-accent/10">
              <CardTitle className="text-sm font-black uppercase text-accent tracking-widest flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Operations Control
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5">
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 bg-secondary/30 rounded-2xl border-2 border-dashed border-muted text-center flex flex-col justify-center gap-1">
                    <p className="text-[10px] font-black text-muted-foreground uppercase">AI Pre-emption</p>
                    <p className="text-lg font-black text-green-600 uppercase leading-none">Enabled</p>
                 </div>
                 <div className="p-4 bg-secondary/30 rounded-2xl border-2 border-dashed border-muted text-center flex flex-col justify-center gap-1">
                    <p className="text-[10px] font-black text-muted-foreground uppercase">Response Team</p>
                    <p className="text-lg font-black text-accent uppercase leading-none">14 Active</p>
                 </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
