
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { dynamicFeatureHighlight } from '@/ai/flows/dynamic-feature-highlight-flow';
import { Sparkles, Headphones, Battery, Volume2, ShieldCheck, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const features = [
  { id: 'sound quality', icon: Volume2, label: 'Audio Fidelity' },
  { id: 'comfort', icon: Headphones, label: 'Ergonomics' },
  { id: 'battery life', icon: Battery, label: 'Power Endurance' },
  { id: 'noise cancellation', icon: ShieldCheck, label: 'Pure Silence' },
];

export default function AiFeatureHighlighter() {
  const [selectedFeature, setSelectedFeature] = useState(features[0].id);
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleHighlight = useCallback(async (featureId: string) => {
    setSelectedFeature(featureId);
    setIsLoading(true);
    try {
      const result = await dynamicFeatureHighlight({ featureOfInterest: featureId });
      setDescription(result.tailoredDescription);
    } catch (error) {
      setDescription("We're unable to generate this insight right now. Please try selecting another feature.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    handleHighlight(features[0].id);
  }, [handleHighlight]);

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
          <Sparkles className="size-4" />
          AI-Powered Insights
        </div>
        <h2 className="text-3xl md:text-4xl font-bold">Discover Your Experience</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Tailor the AuraPods story to your lifestyle. Click a feature to learn how we obsess over every detail.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {features.map((feature) => (
          <Button
            key={feature.id}
            variant={selectedFeature === feature.id ? "default" : "outline"}
            className={cn(
              "h-auto py-6 flex flex-col gap-3 transition-all duration-300",
              selectedFeature === feature.id ? "ring-2 ring-primary ring-offset-4 ring-offset-background" : ""
            )}
            onClick={() => handleHighlight(feature.id)}
            disabled={isLoading}
          >
            <feature.icon className="size-6" />
            <span className="text-xs uppercase tracking-widest font-bold">{feature.label}</span>
          </Button>
        ))}
      </div>

      <Card className="glass overflow-hidden border-none shadow-2xl relative">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles className="size-24 text-primary" />
        </div>
        <CardContent className="p-8 md:p-12 min-h-[250px] flex items-center justify-center">
          {isLoading ? (
            <div className="flex flex-col items-center gap-4 text-primary">
              <Loader2 className="size-8 animate-spin" />
              <p className="animate-pulse font-medium">Curating your experience...</p>
            </div>
          ) : (
            <div className="space-y-6 text-center md:text-left animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="prose prose-invert max-w-none">
                <p className="text-xl md:text-2xl font-light leading-relaxed text-foreground/90 italic">
                  {description ? `"${description}"` : "Selecting a feature..."}
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
