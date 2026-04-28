'use server';
/**
 * @fileOverview This flow is responsible for generating optimized routes for emergency vehicles
 * and creating actionable instructions for traffic officers to clear the path.
 *
 * - generateEmergencyRouteAndInstructions - A function that orchestrates route generation and traffic instruction creation.
 * - EmergencyRouteGenerationInput - The input type for the generateEmergencyRouteAndInstructions function.
 * - EmergencyRouteGenerationOutput - The return type for the generateEmergencyRouteAndInstructions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// 1. Define Zod Schemas

const EmergencyVehicleTypeSchema = z.enum(['AMBULANCE', 'FIRE_TRUCK']);

const EmergencyRouteGenerationInputSchema = z.object({
  vehicleType: EmergencyVehicleTypeSchema,
  currentLocation: z.string().describe('The current geographic location of the emergency vehicle (e.g., "34.0522, -118.2437" or "123 Main St, Anytown").'),
  destination: z.string().describe('The target geographic location (e.g., "34.0522, -118.2437" or "456 Oak Ave, Otherville").'),
  emergencyDetails: z.string().optional().describe('Optional: Specific details about the emergency, e.g., "building fire with potential casualties", "patient with severe trauma".'),
});
export type EmergencyRouteGenerationInput = z.infer<typeof EmergencyRouteGenerationInputSchema>;

const TrafficOfficerInstructionSchema = z.object({
  instructionText: z.string().describe('Clear, concise, and actionable instructions for traffic officers to facilitate emergency vehicle passage.'),
  criticalIntersections: z.array(z.string()).describe('A list of critical intersections or points along the route that require immediate attention from traffic officers.'),
  estimatedArrivalTimeAtFirstIntersection: z.string().optional().describe('Estimated time of arrival at the first critical intersection.'),
});

const OptimizedRouteSchema = z.object({
  summary: z.string().describe('A brief summary of the optimized route.'),
  duration: z.string().describe('The estimated travel time for the route (e.g., "15 minutes", "1 hour 30 minutes").'),
  distance: z.string().describe('The total distance of the route (e.g., "10 miles", "5.5 km").'),
  turnByTurnInstructions: z.array(z.string()).describe('A list of turn-by-turn directions for the route.'),
  potentialCongestionPoints: z.array(z.string()).describe('A list of known or predicted congestion points along the route.'),
});

const AlertRecipientSchema = z.enum(['TRAFFIC_OFFICER', 'HOSPITAL', 'POLICE', 'AMBULANCE']);

const EmergencyRouteGenerationOutputSchema = z.object({
  optimizedRoute: OptimizedRouteSchema,
  trafficOfficerInstructions: TrafficOfficerInstructionSchema,
  alertRecipients: z.array(AlertRecipientSchema).describe('A list of entities that need to be alerted.'),
});
export type EmergencyRouteGenerationOutput = z.infer<typeof EmergencyRouteGenerationOutputSchema>;

// 2. Implement getOptimizedRoute Tool
const getOptimizedRoute = ai.defineTool(
  {
    name: 'getOptimizedRoute',
    description: 'Calculates the fastest and least-congested route between two locations for an emergency vehicle, considering real-time traffic.',
    inputSchema: z.object({
      origin: z.string().describe('The starting geographic location (e.g., "lat,lon" or address).'),
      destination: z.string().describe('The target geographic location (e.g., "lat,lon" or address).'),
      vehicleType: EmergencyVehicleTypeSchema.describe('Type of emergency vehicle to optimize route for.'),
    }),
    outputSchema: OptimizedRouteSchema,
  },
  async (input) => {
    // In a real application, this would call a mapping service API (e.g., Google Maps Directions API)
    // with real-time traffic data to get the optimized route.
    // For this demonstration, we return a mock route.
    const isAmbulance = input.vehicleType === 'AMBULANCE';
    const baseDuration = isAmbulance ? '10 minutes' : '18 minutes';
    const baseDistance = isAmbulance ? '5 miles' : '7 miles';

    return {
      summary: `Optimized route from ${input.origin} to ${input.destination} for a ${input.vehicleType}.`,
      duration: baseDuration,
      distance: baseDistance,
      turnByTurnInstructions: [
        'Start on Main Street.',
        'Turn left onto Elm Avenue.',
        'Continue straight through Market Square.',
        'Turn right onto Hospital Drive / Firehouse Road.',
        `Arrive at ${input.destination}.`,
      ],
      potentialCongestionPoints: [
        'Market Square (heavy pedestrian traffic)',
        'Intersection of Main Street and Oak Avenue (peak hour congestion)',
      ],
    };
  }
);

// 3. Define generateTrafficInstructionsPrompt
const generateTrafficInstructionsPrompt = ai.definePrompt({
  name: 'generateTrafficInstructionsPrompt',
  input: { schema: z.object({
    optimizedRoute: OptimizedRouteSchema,
    vehicleType: EmergencyVehicleTypeSchema,
    emergencyDetails: z.string().optional(),
  })},
  output: { schema: TrafficOfficerInstructionSchema },
  prompt: `You are an expert traffic coordinator providing instructions to traffic officers to clear a path for an emergency vehicle.\n\nThe vehicle is a {{{vehicleType}}}.\nEmergency Details: {{{emergencyDetails}}}\n\nHere is the optimized route information:\nSummary: {{{optimizedRoute.summary}}}\nEstimated Duration: {{{optimizedRoute.duration}}}\nTotal Distance: {{{optimizedRoute.distance}}}\n\nTurn-by-turn Instructions:\n{{#each optimizedRoute.turnByTurnInstructions}} - {{{this}}}\n{{/each}}\n\nPotential Congestion Points:\n{{#each optimizedRoute.potentialCongestionPoints}} - {{{this}}}\n{{/each}}\n\nBased on this information, generate clear, concise, and actionable instructions for traffic officers to ensure the fastest possible passage for the emergency vehicle. Highlight critical intersections and advise on estimated arrival times for prompt action.\n\nInstructions should include:\n1.  A brief summary of the emergency and vehicle type.\n2.  Specific actions for officers at critical intersections.\n3.  Mention of congestion points and how to manage them.\n4.  An estimated arrival time at the first major intersection requiring clearance.\n`,
});

// 4. Implement emergencyRouteGenerationAndTrafficCoordinationFlow
const emergencyRouteGenerationAndTrafficCoordinationFlow = ai.defineFlow(
  {
    name: 'emergencyRouteGenerationAndTrafficCoordinationFlow',
    inputSchema: EmergencyRouteGenerationInputSchema,
    outputSchema: EmergencyRouteGenerationOutputSchema,
  },
  async (input) => {
    const optimizedRoute = await getOptimizedRoute({
      origin: input.currentLocation,
      destination: input.destination,
      vehicleType: input.vehicleType,
    });

    const { output: trafficOfficerInstructions } = await generateTrafficInstructionsPrompt({
      optimizedRoute,
      vehicleType: input.vehicleType,
      emergencyDetails: input.emergencyDetails,
    });

    let alertRecipients: z.infer<typeof AlertRecipientSchema>[] = [
      'TRAFFIC_OFFICER'
    ];

    if (input.vehicleType === 'AMBULANCE') {
      alertRecipients.push('HOSPITAL');
    } else if (input.vehicleType === 'FIRE_TRUCK') {
      alertRecipients.push('POLICE');
      // Depending on emergency details, an ambulance might also be needed at a fire scene.
      // For this implementation, we'll include it by default for fire trucks.
      alertRecipients.push('AMBULANCE');
    }

    return {
      optimizedRoute,
      trafficOfficerInstructions: trafficOfficerInstructions!,
      alertRecipients,
    };
  }
);

// 5. Wrapper Function
export async function generateEmergencyRouteAndInstructions(input: EmergencyRouteGenerationInput): Promise<EmergencyRouteGenerationOutput> {
  return emergencyRouteGenerationAndTrafficCoordinationFlow(input);
}
