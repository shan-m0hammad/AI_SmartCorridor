"use client"

import React, { useState } from 'react';
import { 
  Ambulance, 
  Flame, 
  MapPin, 
  Activity, 
  Send, 
  AlertTriangle, 
  Navigation,
  Clock,
  Phone,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Stethoscope
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAppStore } from "@/lib/store";
import { generateEmergencyRouteAndInstructions, EmergencyRouteGenerationOutput } from "@/ai/flows/emergency-route-generation-and-traffic-coordination";
import { paramedicPatientSummaryAndHospitalReadiness, ParamedicPatientSummaryAndHospitalReadinessOutput } from "@/ai/flows/paramedic-patient-summary-and-hospital-readiness-flow";
import { useToast } from "@/hooks/use-toast";
import Image from 'next/image';
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function EmergencyDashboard() {
  const { setRole, vehicleType, setVehicleType, emergencyActive, setEmergencyActive } = useAppStore();
  const [destination, setDestination] = useState('');
  const [routeData, setRouteData] = useState<EmergencyRouteGenerationOutput | null>(null);
  const [loadingRoute, setLoadingRoute] = useState(false);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [patientSummary, setPatientSummary] = useState<ParamedicPatientSummaryAndHospitalReadinessOutput | null>(null);
  const [patientPickedUp, setPatientPickedUp] = useState(false);
  const { toast } = useToast();

  const handleDispatch = async () => {
    if (!destination || !vehicleType) return;
    setLoadingRoute(true);
    try {
      const result = await generateEmergencyRouteAndInstructions({
        vehicleType: vehicleType,
        currentLocation: "Sector 1 Dispatch Center",
        destination: destination,
        emergencyDetails: `Emergency response for ${vehicleType.toLowerCase()} unit.`
      });
      setRouteData(result);
      setEmergencyActive(true);
      toast({
        title: "Emergency Received",
        description: `Corridor activation sent to ${result.alertRecipients.join(', ')}.`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "System Error",
        description: "Could not activate smart corridor."
      });
    } finally {
      setLoadingRoute(false);
    }
  };

  const handlePatientUpdate = async () => {
    setLoadingSummary(true);
    try {
      const summary = await paramedicPatientSummaryAndHospitalReadiness({
        age: 52,
        gender: "Female",
        chiefComplaint: "Severe Trauma / Unconscious",
        historyOfPresentIllness: "Automobile accident, blunt force trauma",
        pastMedicalHistory: "Type 2 Diabetes",
        medications: "Metformin",
        allergies: "Penicillin",
        vitalSigns: "BP 90/60, HR 125, SpO2 91%",
        initialTreatments: "C-spine stabilized, IV fluids initiated, Oxygen 15L mask",
        glasgowComaScale: "9"
      });
      setPatientSummary(summary);
      toast({
        title: "Hospital Alerted",
        description: "Patient status and readiness needs transmitted to ER staff.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Transmission Failed",
        description: "Hospital connection lost. Use radio backup."
      });
    } finally {
      setLoadingSummary(false);
    }
  };

  if (!vehicleType) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4">
        <Card className="max-w-md w-full border-2 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-headline font-bold text-primary">Vehicle Registration</CardTitle>
            <p className="text-muted-foreground">Select your emergency unit type to begin duty</p>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4">
            <Button 
              variant="outline" 
              className="h-24 flex items-center justify-between px-6 hover:border-primary hover:bg-primary/5 transition-all group"
              onClick={() => setVehicleType('AMBULANCE')}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/20">
                  <Ambulance className="w-8 h-8 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-lg font-headline">Ambulance</p>
                  <p className="text-xs text-muted-foreground italic">EMS / Patient Transport</p>
                </div>
              </div>
              <ChevronRight className="text-muted-foreground" />
            </Button>
            <Button 
              variant="outline" 
              className="h-24 flex items-center justify-between px-6 hover:border-accent hover:bg-accent/5 transition-all group"
              onClick={() => setVehicleType('FIRE_TRUCK')}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-accent/10 rounded-full group-hover:bg-accent/20">
                  <Flame className="w-8 h-8 text-accent" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-lg font-headline">Fire Truck</p>
                  <p className="text-xs text-muted-foreground italic">Fire & Rescue Services</p>
                </div>
              </div>
              <ChevronRight className="text-muted-foreground" />
            </Button>
          </CardContent>
          <CardFooter>
             <Button variant="ghost" className="w-full" onClick={() => setRole(null)}>Cancel Registration</Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  const mapImg = PlaceHolderImages.find(i => i.id === 'map-placeholder');

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className={`p-4 text-white flex justify-between items-center shadow-md ${vehicleType === 'AMBULANCE' ? 'bg-primary' : 'bg-accent'}`}>
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg">
            {vehicleType === 'AMBULANCE' ? <Ambulance /> : <Flame />}
          </div>
          <div>
            <h1 className="text-lg font-headline font-bold leading-tight">LifeLane Response</h1>
            <p className="text-[10px] opacity-80 uppercase tracking-widest">{vehicleType === 'AMBULANCE' ? 'Medical Emergency Unit' : 'Fire Suppression Unit'}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {emergencyActive && (
            <Badge className="bg-white text-destructive animate-pulse-glow flex gap-1">
              <AlertTriangle className="w-3 h-3" /> ACTIVE DISPATCH
            </Badge>
          )}
          <Button variant="ghost" size="icon" onClick={() => setRole(null)}>
            <LogOut className="text-white w-5 h-5" />
          </Button>
        </div>
      </header>

      <div className="flex-1 p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 overflow-y-auto">
        <div className="lg:col-span-8 space-y-4">
          <Card className="border-2 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg font-headline">
                <Navigation className="text-primary w-5 h-5" />
                Dispatch Console
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input 
                    placeholder="Enter Emergency Destination..." 
                    className="pl-10 h-12"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>
                <Button 
                  size="lg"
                  onClick={handleDispatch} 
                  disabled={loadingRoute || !destination}
                  className={`h-12 px-8 font-bold ${vehicleType === 'FIRE_TRUCK' ? 'bg-accent hover:bg-accent/90' : 'bg-primary hover:bg-primary/90'}`}
                >
                  {loadingRoute ? 'Optimizing Corridor...' : 'Emergency Received'}
                </Button>
              </div>

              {routeData && (
                <div className="mt-2 p-4 bg-secondary/50 rounded-xl border border-primary/10 animate-in fade-in slide-in-from-top-2">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-lg font-headline text-primary">Smart Corridor Active</h4>
                      <p className="text-sm text-muted-foreground">{routeData.optimizedRoute.summary}</p>
                    </div>
                    <div className="bg-white p-2 rounded-lg border shadow-sm text-center min-w-[100px]">
                      <div className="flex items-center justify-center gap-1 font-bold text-primary text-xl">
                        <Clock className="w-5 h-5" /> {routeData.optimizedRoute.duration}
                      </div>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">{routeData.optimizedRoute.distance}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 bg-white/50 p-3 rounded-lg border">
                      <p className="text-xs font-bold flex items-center gap-1 text-primary uppercase">
                        <Navigation className="w-3 h-3" /> Optimized Turn-by-Turn
                      </p>
                      <ul className="text-xs space-y-2">
                        {routeData.optimizedRoute.turnByTurnInstructions.map((step, i) => (
                          <li key={i} className="flex gap-2 border-b border-dashed last:border-0 pb-1">
                            <span className="text-primary font-bold">{i+1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-accent/5 p-3 rounded-lg border border-accent/20">
                        <p className="text-xs font-bold flex items-center gap-1 text-accent uppercase mb-2">
                          <ShieldCheck className="w-3 h-3" /> Traffic Control Status
                        </p>
                        <p className="text-xs italic leading-relaxed text-accent/80">
                          "{routeData.trafficOfficerInstructions.instructionText}"
                        </p>
                      </div>
                      <div className="bg-destructive/5 p-3 rounded-lg border border-destructive/20">
                         <p className="text-xs font-bold text-destructive uppercase mb-1">Alert Entities:</p>
                         <div className="flex flex-wrap gap-1">
                           {routeData.alertRecipients.map(r => (
                             <Badge key={r} variant="outline" className="text-[10px] border-destructive/30 text-destructive">{r}</Badge>
                           ))}
                         </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="h-[400px] overflow-hidden border-2 relative shadow-lg">
             {mapImg?.imageUrl && (
              <Image 
                src={mapImg.imageUrl} 
                alt="Live Navigation" 
                fill 
                className="object-cover"
                data-ai-hint="city map"
              />
            )}
            {emergencyActive && (
              <div className="absolute inset-0 bg-primary/5 pointer-events-none border-4 border-destructive/50 animate-pulse-glow" />
            )}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-lg border shadow-lg flex flex-col gap-2">
              <Button size="icon" variant="outline" className="h-8 w-8">+</Button>
              <Button size="icon" variant="outline" className="h-8 w-8">-</Button>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-4 space-y-4">
          {vehicleType === 'AMBULANCE' && (
             <Card className="border-2 border-primary/20 bg-primary/5 shadow-sm overflow-hidden">
                <CardHeader className="bg-primary/10 py-3">
                  <CardTitle className="flex items-center gap-2 text-primary text-base">
                    <Activity className="w-5 h-5" /> Paramedic Patient Log
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-4">
                  {!patientPickedUp ? (
                    <Button className="w-full h-16 text-lg font-bold" onClick={() => setPatientPickedUp(true)}>
                      Patient Picked Up
                    </Button>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <label className="text-xs font-bold uppercase text-muted-foreground">Clinical Update</label>
                          <Badge variant="secondary" className="text-[10px]">Vital Monitoring</Badge>
                        </div>
                        <Textarea 
                          placeholder="Update patient status for ER readiness..." 
                          className="text-sm bg-white min-h-[100px]"
                        />
                      </div>
                      <Button 
                        className="w-full h-12 font-bold" 
                        onClick={handlePatientUpdate}
                        disabled={loadingSummary}
                      >
                        <Send className="mr-2 w-4 h-4" /> Send Hospital Alert
                      </Button>
                    </>
                  )}

                  {patientSummary && (
                    <div className="mt-2 p-3 bg-white rounded-lg border-2 border-primary/20 space-y-3 animate-in fade-in zoom-in-95">
                      <div className="flex items-center gap-2 text-primary">
                        <Stethoscope className="w-4 h-4" />
                        <p className="text-xs font-bold uppercase">Transmission Confirmed</p>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed italic border-l-4 border-primary/30 pl-3">
                        {patientSummary.patientSummary}
                      </p>
                      <div className="pt-2 border-t border-dashed">
                        <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Prep Instructions Issued:</p>
                        <div className="text-[10px] whitespace-pre-wrap bg-secondary/30 p-2 rounded">{patientSummary.hospitalPreparations}</div>
                      </div>
                    </div>
                  )}
                </CardContent>
             </Card>
          )}

          {vehicleType === 'FIRE_TRUCK' && (
            <Card className="border-2 border-accent/20 bg-accent/5 shadow-sm">
              <CardHeader className="bg-accent/10 py-3">
                <CardTitle className="flex items-center gap-2 text-accent text-base">
                  <Activity className="w-5 h-5" /> Support Services
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <div className="p-3 bg-white rounded-lg border border-accent/20 shadow-sm">
                  <p className="font-bold text-sm">Police Coordination</p>
                  <p className="text-xs text-muted-foreground mb-2">Crowd control and perimeter security requested.</p>
                  <Badge className="bg-accent/10 text-accent hover:bg-accent/10 border-accent/20">Awaiting Response</Badge>
                </div>
                <div className="p-3 bg-white rounded-lg border border-accent/20 shadow-sm">
                  <p className="font-bold text-sm">EMS Support</p>
                  <p className="text-xs text-muted-foreground">Nearby ambulance units alerted.</p>
                  <Button size="sm" variant="outline" className="mt-2 w-full text-xs font-bold border-accent text-accent">Request Medical Backup</Button>
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="border-2 shadow-sm">
            <CardHeader className="py-3 border-b">
              <CardTitle className="text-xs font-black uppercase text-muted-foreground tracking-widest">System Log</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y max-h-[200px] overflow-y-auto">
                <div className="p-3 text-[11px] flex gap-3 hover:bg-secondary/20 transition-colors">
                  <span className="text-primary font-bold">12:10</span>
                  <p>Unit logged onto dispatch network.</p>
                </div>
                {emergencyActive && (
                  <>
                    <div className="p-3 text-[11px] flex gap-3 bg-primary/5 hover:bg-primary/10 transition-colors">
                      <span className="text-primary font-bold">12:15</span>
                      <p className="font-medium">Route calculated. Traffic officers notified.</p>
                    </div>
                    <div className="p-3 text-[11px] flex gap-3 hover:bg-secondary/20 transition-colors">
                      <span className="text-primary font-bold">12:16</span>
                      <p>Nearest hospital (City General) alerted to unit deployment.</p>
                    </div>
                  </>
                )}
                {patientSummary && (
                  <div className="p-3 text-[11px] flex gap-3 bg-accent/5 hover:bg-accent/10 transition-colors">
                    <span className="text-accent font-bold">12:20</span>
                    <p className="font-medium">Patient data transmitted to ER. Prep initiated.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
