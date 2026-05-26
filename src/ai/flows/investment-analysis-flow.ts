'use server';
/**
 * @fileOverview Flujo de Genkit para analizar oportunidades de inversión en lotes.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InvestmentInputSchema = z.object({
  lotTitle: z.string(),
  location: z.string(),
  area: z.string(),
  price: z.string(),
  potential: z.string(),
});

const InvestmentOutputSchema = z.object({
  analysis: z.string().describe('Análisis detallado de la oportunidad'),
  riskLevel: z.enum(['Bajo', 'Medio', 'Alto']),
  recommendation: z.string().describe('Recomendación final'),
  projectedROI: z.string().describe('ROI proyectado a 5 años'),
});

export async function analyzeInvestment(input: z.infer<typeof InvestmentInputSchema>) {
  return analyzeInvestmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeInvestmentPrompt',
  input: {schema: InvestmentInputSchema},
  output: {schema: InvestmentOutputSchema},
  prompt: `Eres un analista experto en finca raíz en Colombia. Analiza la siguiente oportunidad de inversión:
  
  Lote: {{lotTitle}}
  Ubicación: {{location}}
  Área: {{area}}
  Precio: {{price}}
  Potencial: {{potential}}
  
  Considera el POT local, tendencias de valorización y demanda de vivienda/comercio.
  Genera un análisis profesional, nivel de riesgo y recomendación.`,
});

const analyzeInvestmentFlow = ai.defineFlow(
  {
    name: 'analyzeInvestmentFlow',
    inputSchema: InvestmentInputSchema,
    outputSchema: InvestmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
