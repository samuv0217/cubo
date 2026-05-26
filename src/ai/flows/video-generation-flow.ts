'use server';
/**
 * @fileOverview Flujo de Genkit para generar videos cinemáticos de obras de construcción.
 * Utiliza el modelo Veo para convertir descripciones de texto en clips de video de alta calidad.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const VideoGenerationInputSchema = z.object({
  prompt: z.string().describe('Descripción detallada de la escena de construcción que se desea generar.'),
  aspectRatio: z.enum(['16:9', '9:16']).default('16:9').describe('Relación de aspecto del video.'),
});

const VideoGenerationOutputSchema = z.object({
  videoUrl: z.string().describe('Data URI del video generado en formato base64.'),
});

export type VideoGenerationInput = z.infer<typeof VideoGenerationInputSchema>;
export type VideoGenerationOutput = z.infer<typeof VideoGenerationOutputSchema>;

export async function generateProjectVideo(input: VideoGenerationInput): Promise<VideoGenerationOutput> {
  return videoGenerationFlow(input);
}

const videoGenerationFlow = ai.defineFlow(
  {
    name: 'videoGenerationFlow',
    inputSchema: VideoGenerationInputSchema,
    outputSchema: VideoGenerationOutputSchema,
  },
  async (input) => {
    // Utilizamos Veo 3 para generación con sonido y alta calidad
    let { operation } = await ai.generate({
      model: googleAI.model('veo-3.0-generate-preview'),
      prompt: `Cinematic construction shot: ${input.prompt}. High detail, professional lighting, 4k resolution.`,
      config: {
        aspectRatio: input.aspectRatio,
      },
    });

    if (!operation) {
      throw new Error('No se pudo iniciar la operación de generación de video.');
    }

    // Polling para esperar a que el video esté listo (puede tardar hasta un minuto)
    while (!operation.done) {
      operation = await ai.checkOperation(operation);
      if (!operation.done) {
        await new Promise((resolve) => setTimeout(resolve, 5000));
      }
    }

    if (operation.error) {
      throw new Error('Error al generar el video: ' + operation.error.message);
    }

    const videoPart = operation.output?.message?.content.find((p) => !!p.media);
    if (!videoPart || !videoPart.media) {
      throw new Error('No se encontró el contenido del video en la respuesta.');
    }

    // Descargar el video y convertirlo a base64 para enviarlo al cliente
    const videoDownloadResponse = await fetch(
      `${videoPart.media.url}&key=${process.env.GEMINI_API_KEY}`
    );
    
    if (!videoDownloadResponse.ok) {
      throw new Error('Fallo al descargar el video generado.');
    }

    const arrayBuffer = await videoDownloadResponse.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString('base64');

    return {
      videoUrl: `data:video/mp4;base64,${base64}`,
    };
  }
);
