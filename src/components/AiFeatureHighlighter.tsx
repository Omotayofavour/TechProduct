"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Headphones, Battery, Volume2, ShieldCheck, Stars } from 'lucide-react';
import { cn } from '@/lib/utils';

const features = [
  { 
    id: 'sound quality', 
    icon: Volume2, 
    label: 'Audio Fidelity',
    description: "Immerse yourself in sparkling high-definition sound. Our custom 40mm drivers are tuned to deliver crystal-clear highs and deep, rhythmic bass that brings your favorite tracks to life with a magical touch. ✨"
  },
  { 
    id: 'comfort', 
    icon: Headphones, 
    label: 'Ergonomics',
    description: "Cloud-like comfort for all-day wear. The ultra-soft memory foam cushions are wrapped in premium faux leather, making them feel as good as they look. Perfect for long cozy study marathons. 💖"
  },
  { 
    id: 'battery life', 
    icon: Battery, 
    label: 'Power Endurance',
    description: "Keep the magic glowing for up to 40 hours! With fast-charging capabilities, a quick 10-minute charge gives you 5 hours of playback, so you're never without your aesthetic soundtrack. 🔋"
  },
  { 
    id: 'noise cancellation', 
    icon: ShieldCheck, 
    label: 'Pure Silence',
    description: "Block out the world and focus on your vibe. Our advanced noise isolation ensures you can enjoy your music in peace, whether you're at a crowded cafe or on your next big adventure. 🎧"
  },
];

export default function AiFeatureHighlighter() {
  const [selectedFeature, setSelectedFeature] = useState(features[0]);

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
          <Stars className="size-4" />
          AuraPods Magic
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
            variant={selectedFeature.id === feature.id ? "default" : "outline"}
            className={cn(
              "h-auto py-6 flex flex-col gap-3 transition-all duration-300",
              selectedFeature.id === feature.id ? "ring-2 ring-primary ring-offset-4 ring-offset-background" : ""
            )}
            onClick={() => setSelectedFeature(feature)}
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
          <div className="space-y-6 text-center md:text-left animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="prose prose-invert max-w-none">
              <p className="text-xl md:text-2xl font-light leading-relaxed text-foreground/90 italic">
                "{selectedFeature.description}"
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
