'use server';
/**
 * @fileOverview This file implements a Genkit flow that generates a tailored description of AuraPods headphones
 * based on a user's specific area of interest (e.g., "sound quality", "comfort", "battery life").
 *
 * - dynamicFeatureHighlight - A function that handles generating the tailored feature description.
 * - DynamicFeatureHighlightInput - The input type for the dynamicFeatureHighlight function.
 * - DynamicFeatureHighlightOutput - The return type for the dynamicFeatureHighlight function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DynamicFeatureHighlightInputSchema = z.object({
  featureOfInterest: z.string().describe('The specific feature or area of interest the user wants to know about (e.g., "sound quality", "comfort", "battery life").'),
  productName: z.string().default('AuraPods').describe('The name of the product.'),
  productDescription: z.string().default('AuraPods are premium wireless headphones designed for an immersive audio experience. Featuring a stunning, vibrant purple finish, they boast exceptional sound quality, superior comfort for extended wear, and long-lasting battery life. AuraPods combine elegant design with cutting-edge technology to deliver a truly captivating listening journey, reminiscent of high-end consumer electronics.').describe('A general description of the product.'),
  keyFeatures: z.array(z.string()).default([
    'Immersive high-fidelity audio with deep bass and crystal-clear highs.',
    'Ergonomic, plush earcups and an adjustable headband for unparalleled comfort during long listening sessions.',
    'Up to 30 hours of battery life on a single charge, with fast-charging capabilities.',
    'Advanced noise cancellation technology to eliminate distractions.',
    'Intuitive touch controls for seamless music and call management.',
    'Durable, lightweight construction with premium materials.',
    'Sleek, modern design with a distinctive #9333E0 purple finish.'
  ]).describe('A list of key features and benefits of the product.'),
});
export type DynamicFeatureHighlightInput = z.infer<typeof DynamicFeatureHighlightInputSchema>;

const DynamicFeatureHighlightOutputSchema = z.object({
  tailoredDescription: z.string().describe('A compelling, tailored description of how the AuraPods meet the user\u0027s needs in the specified area of interest.'),
});
export type DynamicFeatureHighlightOutput = z.infer<typeof DynamicFeatureHighlightOutputSchema>;

export async function dynamicFeatureHighlight(input: DynamicFeatureHighlightInput): Promise<DynamicFeatureHighlightOutput> {
  return dynamicFeatureHighlightFlow(input);
}

const dynamicFeatureHighlightPrompt = ai.definePrompt({
  name: 'dynamicFeatureHighlightPrompt',
  input: { schema: DynamicFeatureHighlightInputSchema },
  output: { schema: DynamicFeatureHighlightOutputSchema },
  prompt: `You are an expert marketing copywriter for ${DynamicFeatureHighlightInputSchema.shape.productName.getDefault()}. Your goal is to create attractive and modern marketing copy.

Product Name: {{{productName}}}
General Product Description: {{{productDescription}}}
Key Features:
{{#each keyFeatures}}- {{{this}}}
{{/each}}

The user is specifically interested in the "{{{featureOfInterest}}}" aspect of the ${DynamicFeatureHighlightInputSchema.shape.productName.getDefault()}.

Generate a compelling, tailored marketing description (1-2 paragraphs) that highlights how the ${DynamicFeatureHighlightInputSchema.shape.productName.getDefault()} excels in the user's "{{{featureOfInterest}}}" area of interest. Focus solely on this specific feature and its benefits, ensuring the tone is modern, attractive, and persuasive. Do not repeat the general product description; instead, elaborate on the selected feature using details from the key features provided.

Your response should be in the form of a JSON object with a single field: 'tailoredDescription'.`,
});

const dynamicFeatureHighlightFlow = ai.defineFlow(
  {
    name: 'dynamicFeatureHighlightFlow',
    inputSchema: DynamicFeatureHighlightInputSchema,
    outputSchema: DynamicFeatureHighlightOutputSchema,
  },
  async (input) => {
    const { output } = await dynamicFeatureHighlightPrompt(input);
    return output!;
  }
);
