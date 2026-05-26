'use server';
/**
 * @fileOverview This file implements a Genkit flow for intelligently matching clients with construction workers.
 * It analyzes job requirements and worker profiles to suggest the most suitable professionals.
 *
 * - matchWorkers - A function that initiates the worker matching process.
 * - MatchWorkersInput - The input type for the matchWorkers function.
 * - MatchWorkersOutput - The return type for the matchWorkers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// --- Input Schema ---
const MatchWorkersInputSchema = z.object({
  jobId: z.string().optional().describe('Optional ID of the job to fetch details for.'),
  jobTitle: z.string().describe('A concise title for the job.'),
  jobDescription: z.string().describe('Detailed description of the construction job, including scope, materials, and specific requirements.'),
  jobCategory: z.string().describe('The main category of the job (e.g., "Plumbing", "Electrical", "Structural", "Finishing").'),
  jobLocation: z.object({
    latitude: z.number().describe('Latitude of the job location.'),
    longitude: z.number().describe('Longitude of the job location.'),
    address: z.string().describe('Human-readable address or neighborhood for the job location.'),
  }).describe('The geographical location of the job.'),
  jobBudget: z.number().optional().describe('Estimated budget for the job in COP.'),
  jobStartDate: z.string().optional().describe('Desired start date for the job in YYYY-MM-DD format.'),
});
export type MatchWorkersInput = z.infer<typeof MatchWorkersInputSchema>;

// --- Output Schema ---
const RecommendedWorkerSchema = z.object({
  workerId: z.string().describe('The unique identifier of the recommended worker.'),
  name: z.string().describe('The name of the recommended worker.'),
  specialties: z.array(z.string()).describe('Key specialties of the worker that match the job.'),
  rating: z.number().describe('The worker\'s overall rating.'),
  matchReason: z.string().describe('A brief explanation why this worker is suitable for the job.'),
});

const MatchWorkersOutputSchema = z.object({
  recommendedWorkers: z.array(RecommendedWorkerSchema).describe('A ranked list of the most suitable workers for the job.'),
});
export type MatchWorkersOutput = z.infer<typeof MatchWorkersOutputSchema>;

// --- Mock Data for Workers (in a real app, this would come from Firestore or a service) ---
const mockWorkers = [
  { id: 'worker1', name: 'Juan Perez', specialties: ['plumbing', 'sanitary installations', 'gas installations'], rating: 4.8, location: 'Bogota, Usaquén', availability: 'full-time', portfolioSummary: 'Installed complex water systems and gas lines in 10+ residential projects. Certified in NTC 2505 and NTC 1500.' },
  { id: 'worker2', name: 'Maria Garcia', specialties: ['painting', 'stucco', 'drywall', 'decorative finishes'], rating: 4.5, location: 'Bogota, Chapinero', availability: 'weekends', portfolioSummary: 'Expert in decorative painting, detailed stucco work, and modern drywall installations. Completed projects in commercial and residential settings.' },
  { id: 'worker3', name: 'Carlos Rodriguez', specialties: ['structural masonry', 'concrete work', 'foundation'], rating: 4.9, location: 'Bogota, Suba', availability: 'full-time', portfolioSummary: 'Led construction of 5 commercial building foundations and multiple residential structural projects. Specializes in earthquake-resistant designs.' },
  { id: 'worker4', name: 'Ana Lopez', specialties: ['electrical installations', 'lighting', 'low voltage systems'], rating: 4.7, location: 'Bogota, Kennedy', availability: 'part-time', portfolioSummary: 'Certified electrician with experience in both residential and industrial electrical systems. Expert in LED lighting and smart home integrations.' },
  { id: 'worker5', name: 'Pedro Martinez', specialties: ['carpentry', 'woodwork', 'furniture assembly'], rating: 4.2, location: 'Bogota, Engativá', availability: 'full-time', portfolioSummary: 'Skilled carpenter for custom furniture, door/window installations, and general wood repairs.' },
  { id: 'worker6', name: 'Laura Sanchez', specialties: ['tile installation', 'flooring', 'bathroom remodels'], rating: 4.6, location: 'Bogota, Fontibón', availability: 'full-time', portfolioSummary: 'Precision tile layer for floors, walls, and intricate bathroom remodels. Handles ceramic, porcelain, and natural stone.' },
  { id: 'worker7', name: 'Felipe Vargas', specialties: ['roofing', 'waterproofing', 'general repairs'], rating: 4.3, location: 'Bogota, Usaquén', availability: 'full-time', portfolioSummary: 'Experienced roofer, expert in various materials including clay tiles, asphalt shingles, and metal. Specializes in leak detection and waterproofing solutions.' },
  { id: 'worker8', name: 'Sofía Gomez', specialties: ['plumbing', 'basic electrical', 'painting', 'general maintenance'], rating: 4.1, location: 'Bogota, Kennedy', availability: 'full-time', portfolioSummary: 'Versatile handywoman for general home repairs and maintenance. Good at plumbing fixes, minor electrical work, and painting.' },
];

// Helper to simulate fetching workers (in a real scenario, this would be a Firestore query)
async function fetchWorkersByLocationAndSpecialty(
  jobLocation: MatchWorkersInput['jobLocation'],
  jobCategory: string
): Promise<typeof mockWorkers> {
  // In a real application, you'd use Firestore GeoQueries and actual worker data from the 'workers' collection.
  // For this mock, we'll filter by a simple location string match and category overlap.
  const locationText = jobLocation.address.toLowerCase();
  const lowerJobCategory = jobCategory.toLowerCase();

  return mockWorkers.filter(worker => {
    const workerLocationMatches = worker.location.toLowerCase().includes(locationText.split(',')[0].trim()) ||
                                  locationText.includes(worker.location.toLowerCase().split(',')[0].trim());

    const workerSpecialtyMatches = worker.specialties.some(specialty =>
      specialty.toLowerCase().includes(lowerJobCategory) || lowerJobCategory.includes(specialty.toLowerCase())
    );

    return workerLocationMatches && workerSpecialtyMatches;
  }).slice(0, 5); // Limit to top 5 workers for the prompt context, simulating initial filtering.
}

// --- Genkit Prompt Definition ---
const matchWorkersPrompt = ai.definePrompt({
  name: 'matchWorkersPrompt',
  input: { schema: MatchWorkersInputSchema.omit({ jobId: true }) }, // jobId is handled by the flow, not direct prompt input
  output: { schema: MatchWorkersOutputSchema },
  prompt: `You are an expert construction project manager for Cubo, a platform connecting clients with skilled construction workers in Colombia.
Your task is to analyze a given job description and a list of available worker profiles, then recommend the most suitable workers.

The client's job requirements are:
Title: {{{jobTitle}}}
Description: {{{jobDescription}}}
Category: {{{jobCategory}}}
Location: {{{jobLocation.address}}}
{{#if jobBudget}}Budget: COP {{{jobBudget}}}{{/if}}
{{#if jobStartDate}}Desired Start Date: {{{jobStartDate}}}{{/if}}

Here is a list of potential workers, with their ID, name, specialties, rating, general location, and a summary of their portfolio. Analyze each worker's fit for the job based on their skills, experience, location proximity, and rating. Prioritize relevance of specialties and demonstrated experience.
Exclude any workers who are clearly unsuitable for the job category or description.

Available Workers (ID | Name | Specialties | Rating | Location | Portfolio Summary):
{{#each availableWorkers}}
- {{this.id}} | {{this.name}} | {{this.specialties}} | {{this.rating}} | {{this.location}} | {{this.portfolioSummary}}
{{/each}}

Based on the job requirements and the available workers, recommend the top 3-5 most suitable workers. For each recommended worker, provide their ID, name, key specialties relevant to the job, their rating, and a concise reason for their suitability. Present the output in a JSON array format as specified by the schema. If no suitable workers are found, return an empty array for recommendedWorkers.`,
});

// --- Genkit Flow Definition ---
const matchWorkersFlow = ai.defineFlow(
  {
    name: 'matchWorkersFlow',
    inputSchema: MatchWorkersInputSchema,
    outputSchema: MatchWorkersOutputSchema,
  },
  async (input) => {
    // In a real application, if input.jobId is provided, you would fetch job details from Firestore.
    // For this example, we assume job details are directly in the input.

    // Simulate fetching workers based on job location and category.
    // In a real app, this would involve a Firestore query, potentially with GeoFirestore for proximity and other filters.
    const filteredWorkers = await fetchWorkersByLocationAndSpecialty(
      input.jobLocation,
      input.jobCategory
    );

    // Prepare worker data for the prompt
    const availableWorkersForPrompt = filteredWorkers.map(worker => ({
      id: worker.id,
      name: worker.name,
      specialties: worker.specialties.join(', '), // Join specialties into a string for the prompt context
      rating: worker.rating,
      location: worker.location,
      portfolioSummary: worker.portfolioSummary,
    }));

    // If no workers are found after initial filtering, return an empty list
    if (availableWorkersForPrompt.length === 0) {
      return { recommendedWorkers: [] };
    }

    const promptInput = {
      jobTitle: input.jobTitle,
      jobDescription: input.jobDescription,
      jobCategory: input.jobCategory,
      jobLocation: input.jobLocation,
      jobBudget: input.jobBudget,
      jobStartDate: input.jobStartDate,
      availableWorkers: availableWorkersForPrompt,
    };

    const {output} = await matchWorkersPrompt(promptInput);

    // The prompt's output is already structured by the outputSchema, so we can return it directly.
    // Handle potential null output from the model gracefully.
    return output || { recommendedWorkers: [] };
  }
);

// --- Exported Wrapper Function ---
export async function matchWorkers(input: MatchWorkersInput): Promise<MatchWorkersOutput> {
  return matchWorkersFlow(input);
}
