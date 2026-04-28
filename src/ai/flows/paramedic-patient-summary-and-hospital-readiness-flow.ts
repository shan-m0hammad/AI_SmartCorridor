'use server';
/**
 * @fileOverview A Genkit flow for paramedics to generate patient summaries and hospital readiness alerts.
 *
 * - paramedicPatientSummaryAndHospitalReadiness - A function that handles generating patient summaries and hospital readiness.
 * - ParamedicPatientSummaryAndHospitalReadinessInput - The input type for the paramedicPatientSummaryAndHospitalReadiness function.
 * - ParamedicPatientSummaryAndHospitalReadinessOutput - The return type for the paramedicPatientSummaryAndHospitalReadiness function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const ParamedicPatientSummaryAndHospitalReadinessInputSchema = z.object({
  patientId: z.string().optional().describe('Unique identifier for the patient.'),
  age: z.number().describe('The age of the patient in years.'),
  gender: z.string().describe('The gender of the patient.'),
  chiefComplaint: z.string().describe('The main reason for the patient seeking medical attention.'),
  historyOfPresentIllness: z.string().describe('A brief narrative describing the onset and progression of the current illness or injury.'),
  pastMedicalHistory: z.string().describe('Relevant past medical conditions of the patient.'),
  medications: z.string().describe('Current medications the patient is taking.'),
  allergies: z.string().describe('Known allergies of the patient.'),
  vitalSigns: z.string().describe('Current vital signs (e.g., BP, HR, RR, SpO2, Temp).'),
  glasgowComaScale: z.string().describe('Glasgow Coma Scale (GCS) score, if applicable.'),
  initialTreatments: z.string().describe('Initial medical interventions performed by paramedics.'),
  additionalNotes: z.string().optional().describe('Any other relevant observations or details.'),
});
export type ParamedicPatientSummaryAndHospitalReadinessInput = z.infer<typeof ParamedicPatientSummaryAndHospitalReadinessInputSchema>;

// Output Schema
const ParamedicPatientSummaryAndHospitalReadinessOutputSchema = z.object({
  patientSummary: z.string().describe('A concise, critical summary of the patient\'s condition for hospital staff.'),
  hospitalPreparations: z.string().describe('Suggested immediate preparations for the hospital, formatted as a bulleted list (e.g., "- Prepare trauma room\n- Notify general surgeon\n- Cross-match 4 units of blood").'),
});
export type ParamedicPatientSummaryAndHospitalReadinessOutput = z.infer<typeof ParamedicPatientSummaryAndHospitalReadinessOutputSchema>;

// Wrapper function
export async function paramedicPatientSummaryAndHospitalReadiness(input: ParamedicPatientSummaryAndHospitalReadinessInput): Promise<ParamedicPatientSummaryAndHospitalReadinessOutput> {
  return paramedicPatientSummaryAndHospitalReadinessFlow(input);
}

// Genkit Prompt
const patientSummaryPrompt = ai.definePrompt({
  name: 'patientSummaryAndHospitalReadinessPrompt',
  input: {schema: ParamedicPatientSummaryAndHospitalReadinessInputSchema},
  output: {schema: ParamedicPatientSummaryAndHospitalReadinessOutputSchema},
  prompt: `You are an expert emergency medical professional assisting hospital staff.\nYour task is to review the provided patient information and generate two key pieces of information:\n1.  A concise, critical summary of the patient's current condition, highlighting immediate life threats, relevant history, and interventions. This summary should be brief but comprehensive enough for rapid handover.\n2.  A list of suggested immediate preparations the hospital staff should make before the patient's arrival to ensure optimal and timely care. Think about specific actions, equipment, or personnel.\n\nPatient Information:\nPatient ID: {{{patientId}}}\nAge: {{{age}}}\nGender: {{{gender}}}\nChief Complaint: {{{chiefComplaint}}}\nHistory of Present Illness: {{{historyOfPresentIllness}}}\nPast Medical History: {{{pastMedicalHistory}}}\nMedications: {{{medications}}}\nAllergies: {{{allergies}}}\nVital Signs: {{{vitalSigns}}}\nGlasgow Coma Scale: {{{glasgowComaScale}}}\nInitial Treatments: {{{initialTreatments}}}\nAdditional Notes: {{{additionalNotes}}}\n\nPlease format the hospital preparations as a bulleted list within the 'hospitalPreparations' field.`,
});

// Genkit Flow
const paramedicPatientSummaryAndHospitalReadinessFlow = ai.defineFlow(
  {
    name: 'paramedicPatientSummaryAndHospitalReadinessFlow',
    inputSchema: ParamedicPatientSummaryAndHospitalReadinessInputSchema,
    outputSchema: ParamedicPatientSummaryAndHospitalReadinessOutputSchema,
  },
  async (input) => {
    const {output} = await patientSummaryPrompt(input);
    if (!output) {
      throw new Error('Failed to generate patient summary and hospital preparations.');
    }
    return output;
  }
);
