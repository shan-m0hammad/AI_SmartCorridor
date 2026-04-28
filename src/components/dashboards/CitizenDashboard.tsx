"use client"

import React, { useState } from 'react';
import { Search, MapPin, Navigation, Info, ShieldCheck, LogOut, Compass, ArrowRight, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/lib/store";
import Image from 'next/image';
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function CitizenDashboard() {
  const { setRole } = useAppStore();
  const [search, setSearch] = useState('');
  const mapImg = PlaceHolderImages.find(i => i.id === 'map-placeholder');

  const trafficRules = [
    { 
      title: "Smart Corridor Awareness", 
      description: "When blue lights are visible, pull over to the nearest side immediately.", 
      status: "Emergency",
      icon: Navigation
    },
    { 
      title: "Peak Hour Restrictions", 
      description: "Trucks and heavy vehicles restricted on Main Expressway until 10 AM.", 
      status: "Enforced",
      icon: Compass
    },
    { 
      title: "Urban Speed Limits", 
      description: "Residential zones limited to 30km/h for safety.", 
      status: "Active",
      icon: ShieldCheck
    }
  ];

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      <header className="flex items-center justify-between p-4 border-b bg-white/80 backdrop-blur shadow-sm z-20">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20">
            <Navigation className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-headline font-bold text-primary">LifeLane Citizen</h1>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">Smart City Traffic Guide</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="hidden sm:flex items-center gap-1 bg-green-100 text-green-700 border-green-200">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Live Advisory Active
          </Badge>
          <Button variant="ghost" size="icon" onClick={() => setRole(null)}>
            <LogOut className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
          </Button>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <div className="flex-[3] relative bg-secondary/20 h-[50vh] md:h-full">
          <div className="absolute top-4 left-4 right-4 z-10 flex gap-2">
            <div className="relative flex-1 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4 group-focus-within:text-primary transition-colors" />
              <Input 
                className="pl-10 h-12 bg-white/95 backdrop-blur border-2 border-primary/10 shadow-xl focus:border-primary/40 focus:ring-0 rounded-xl" 
                placeholder="Where are you going today?" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button size="lg" className="shadow-xl h-12 px-6 rounded-xl font-bold bg-primary hover:bg-primary/90">
              <Navigation className="mr-2 h-4 w-4" /> Get Route
            </Button>
          </div>
          
          <div className="w-full h-full relative">
            {mapImg?.imageUrl && (
              <Image 
                src={mapImg.imageUrl} 
                alt="City Map Navigation" 
                fill 
                className="object-cover"
                data-ai-hint="city map"
              />
            )}
            
            <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-2xl border-2 border-primary/5 min-w-[280px]">
              <div className="flex items-center justify-between mb-4">
                <p className="font-black font-headline text-primary text-sm uppercase tracking-wider">Live Traffic Hub</p>
                <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-6 border-b border-dashed pb-3">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold">North Avenue</span>
                    <span className="text-[10px] text-muted-foreground">Normal congestion</span>
                  </div>
                  <Badge className="bg-green-500/10 text-green-600 border-green-200 hover:bg-green-500/10">SMOOTH</Badge>
                </div>
                <div className="flex items-center justify-between gap-6 border-b border-dashed pb-3">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold">City Center Hub</span>
                    <span className="text-[10px] text-muted-foreground">High volume (5 min delay)</span>
                  </div>
                  <Badge variant="outline" className="text-orange-500 border-orange-200 uppercase text-[10px]">Moderate</Badge>
                </div>
                <div className="flex items-center justify-between gap-6">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold">Sector 4 Bridge</span>
                    <span className="text-[10px] text-muted-foreground">Accident reported</span>
                  </div>
                  <Badge variant="destructive" className="animate-pulse">CRITICAL</Badge>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4 h-9 text-xs border-primary/20 hover:bg-primary/5">
                Report Incident <ArrowRight className="ml-2 w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 border-l bg-white/50 backdrop-blur-sm overflow-y-auto p-6 space-y-8">
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-lg">
                <BookOpen className="text-primary w-5 h-5" />
              </div>
              <h2 className="text-xl font-headline font-bold text-foreground">Traffic Guidelines</h2>
            </div>
            <div className="space-y-4">
              {trafficRules.map((rule, i) => (
                <Card key={i} className="group border-2 border-primary/5 hover:border-primary/20 transition-all shadow-sm hover:shadow-md rounded-xl overflow-hidden">
                  <CardHeader className="p-4 pb-2 flex flex-row items-center gap-3">
                    <div className={`p-2 rounded-lg ${rule.status === 'Emergency' ? 'bg-destructive/10 text-destructive' : 'bg-secondary/80 text-primary'}`}>
                      <rule.icon className="w-4 h-4" />
                    </div>
                    <CardTitle className="text-sm font-headline font-bold">{rule.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 pl-14">
                    <p className="text-[13px] text-muted-foreground mb-3 leading-relaxed">{rule.description}</p>
                    <Badge variant={rule.status === 'Emergency' ? 'destructive' : 'secondary'} className="text-[10px] px-2 py-0">
                      {rule.status}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="bg-gradient-to-br from-primary/10 to-transparent p-5 rounded-2xl border-2 border-primary/10 shadow-inner">
            <div className="flex items-center gap-2 mb-3">
              <Info className="text-primary w-4 h-4" />
              <h3 className="font-headline font-bold text-sm text-primary uppercase tracking-wider">Smart Advisory</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We recommend using the <span className="font-bold text-foreground">Riverside Bypass</span> for any travel to the North Sector today. Real-time sensors indicate a 12-minute saving compared to the main artery.
            </p>
            <Button variant="link" className="p-0 h-auto text-xs font-bold mt-2 text-primary">
              View Recommended Route
            </Button>
          </section>
          
          <div className="pt-4 border-t border-dashed">
            <p className="text-[10px] text-center text-muted-foreground uppercase font-black tracking-widest">Powered by LifeLane AI</p>
          </div>
        </div>
      </div>
    </div>
  );
}
