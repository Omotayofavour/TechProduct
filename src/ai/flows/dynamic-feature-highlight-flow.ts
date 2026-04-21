'use server';
/**
 * @fileOverview This file implements a Genkit flow that generates a tailored description of AuraPods Kawaii headphones
 * based on a user's specific area of interest.
 *
 * - dynamicFeatureHighlight - A function that handles generating the tailored feature description.
 * - DynamicFeatureHighlightInput - The input type for the dynamicFeatureHighlight function.
 * - DynamicFeatureHighlightOutput - The return type for the dynamicFeatureHighlight function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DynamicFeatureHighlightInputSchema = z.object({
  featureOfInterest: z.string().describe('The specific feature or area of interest the user wants to know about (e.g., "sound quality", "comfort", "cat ears").'),
  productName: z.string().default('AuraPods Kawaii').describe('The name of the product.'),
  productDescription: z.string().default('AuraPods Kawaii are the ultimate cute pair of wireless over-ear headphones. Designed with a playful cartoon aesthetic, they feature adorable plush-looking cat ears with integrated glowing LED accents. Available in a variety of sweet pastel finishes like Sakura Pink and Mint Frost, they combine high-fidelity sound with a charming, trendy aesthetic perfect for girls and gamers alike.').describe('A general description of the product.'),
  keyFeatures: z.array(z.string()).default([
    'Playful cat-ear design with custom RGB LED lighting.',
    'Ultra-soft memory foam ear cushions for all-day kawaii comfort.',
    'Sleek, glossy pastel finishes that match any aesthetic.',
    'High-definition spatial audio for an immersive cute-core experience.',
    'Intuitive paw-print touch controls for music and calls.',
    'Lightweight, foldable frame for on-the-go adventures.',
    'Long-lasting 40-hour battery life with fast charging.'
  ]).describe('A list of key features and benefits of the product.'),
});
export type DynamicFeatureHighlightInput = z.infer<typeof DynamicFeatureHighlightInputSchema>;

const DynamicFeatureHighlightOutputSchema = z.object({
  tailoredDescription: z.string().describe('A compelling, tailored description of how the AuraPods meet the user\'s needs in the specified area of interest.'),
});
export type DynamicFeatureHighlightOutput = z.infer<typeof DynamicFeatureHighlightOutputSchema>;

export async function dynamicFeatureHighlight(input: DynamicFeatureHighlightInput): Promise<DynamicFeatureHighlightOutput> {
  return dynamicFeatureHighlightFlow(input);
}

const dynamicFeatureHighlightPrompt = ai.definePrompt({
  name: 'dynamicFeatureHighlightPrompt',
  input: { schema: DynamicFeatureHighlightInputSchema },
  output: { schema: DynamicFeatureHighlightOutputSchema },
  prompt: `You are an expert marketing copywriter for {{{productName}}}. Your goal is to create attractive, fun, and trendy marketing copy aimed at a young, style-conscious audience (girly, fun, and stylish aesthetic).

Product Name: {{{productName}}}
General Product Description: {{{productDescription}}}
Key Features:
{{#each keyFeatures}}- {{{this}}}
{{/each}}

The user is specifically interested in the "{{{featureOfInterest}}}" aspect of {{{productName}}}.

Generate a compelling, tailored marketing description (1-2 paragraphs) that highlights how {{{productName}}} excels in the user's "{{{featureOfInterest}}}" area of interest. Focus on the playful, cute, and modern aspects of the design. Use emojis sparingly but effectively (e.g. ✨, 💖, 🎧). Ensure the tone is bubbly, persuasive, and modern.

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
