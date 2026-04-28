"use client"

import { create } from 'zustand';

export type UserRole = 'CITIZEN' | 'EMERGENCY' | 'HOSPITAL' | 'TRAFFIC_OFFICER' | null;
export type VehicleType = 'AMBULANCE' | 'FIRE_TRUCK' | null;

interface AppState {
  role: UserRole;
  vehicleType: VehicleType;
  emergencyActive: boolean;
  setRole: (role: UserRole) => void;
  setVehicleType: (type: VehicleType) => void;
  setEmergencyActive: (active: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  role: null,
  vehicleType: null,
  emergencyActive: false,
  setRole: (role) => set({ role }),
  setVehicleType: (type) => set({ vehicleType: type }),
  setEmergencyActive: (active) => set({ emergencyActive: active }),
}));
