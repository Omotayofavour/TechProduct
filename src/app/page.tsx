"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import HeadphoneModel from '@/components/HeadphoneModel';
import AiFeatureHighlighter from '@/components/AiFeatureHighlighter';
import { useToast } from "@/hooks/use-toast";
import { 
  ShoppingBag, 
  ChevronRight, 
  ArrowRight, 
  Heart, 
  Sparkles, 
  Stars, 
  Zap,
  Globe,
  Palette,
  Play,
  Cat
} from 'lucide-react';
import { cn } from '@/lib/utils';

const headphoneColors = [
  { name: 'Sakura Pink', value: '#FFB7C5', bgClass: 'bg-[#FFB7C5]' },
  { name: 'Mint Frost', value: '#A7F3D0', bgClass: 'bg-[#A7F3D0]' },
  { name: 'Lilac Dream', value: '#D8B4FE', bgClass: 'bg-[#D8B4FE]' },
  { name: 'Peach Glow', value: '#FFD1A9', bgClass: 'bg-[#FFD1A9]' },
  { name: 'Cloud Blue', value: '#BAE6FD', bgClass: 'bg-[#BAE6FD]' },
];

export default function Home() {
  const [activeColor, setActiveColor] = useState(headphoneColors[0]);
  const heroImg = PlaceHolderImages.find(img => img.id === 'aurapods-hero');
  const { toast } = useToast();

  const handleAction = (title: string) => {
    toast({
      title: `${title} initiated`,
      description: "Our Kawaii store is currently in preview mode. Stay tuned!",
    });
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="size-8 md:size-10 bg-primary rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12 shadow-lg shadow-primary/20">
              <span className="text-white font-black text-xl md:text-2xl">A</span>
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-tighter">AuraPods</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#features" className="hover:text-primary transition-colors">Aesthetic</a>
            <a href="#visualizer" className="hover:text-primary transition-colors">3D View</a>
            <a href="#specs" className="hover:text-primary transition-colors">Details</a>
          </div>

          <Button 
            size="sm"
            className="rounded-full px-6 md:px-8 bg-primary hover:bg-primary/90 md:h-11 shadow-lg shadow-primary/20"
            onClick={() => handleAction("Pre-order")}
          >
            Pre-order
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-12 md:pt-48 md:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full -z-10">
          <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-primary/20 blur-[100px] md:blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-pink-400/20 blur-[100px] md:blur-[120px] rounded-full animate-pulse delay-1000" />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-left-8 duration-700 text-center lg:text-left flex flex-col items-center lg:items-start">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
              <span className="text-primary flex items-center gap-1">
                <Cat className="size-3" /> New Kawaii Edition
              </span>
              <span className="w-1 h-1 bg-white/30 rounded-full" />
              <span>Series 1 Cute</span>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold leading-[1.1] md:leading-[0.9] break-words w-full">
              Style That <br className="hidden sm:block" />
              <span className="gradient-text">Glows with You.</span>
            </h1>
            <p className="text-base md:text-xl text-muted-foreground max-w-md leading-relaxed">
              Experience adorable sound with our playful cat-ear design. Sleek, glossy, and perfectly aesthetic.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="h-12 md:h-14 px-8 md:px-10 rounded-full text-base md:text-lg font-bold w-full sm:w-auto shadow-lg shadow-primary/20"
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Started
                <ChevronRight className="ml-2 size-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-12 md:h-14 px-8 md:px-10 rounded-full text-base md:text-lg border-white/10 hover:bg-white/5 w-full sm:w-auto"
                onClick={() => handleAction("Watch Film")}
              >
                <Play className="mr-2 size-4 fill-current" />
                Watch Film
              </Button>
            </div>
          </div>

          <div className="relative flex flex-col items-center w-full">
            <div className="relative w-full max-w-[400px] md:max-w-[500px] aspect-square animate-in fade-in zoom-in-95 duration-1000">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent rounded-full blur-3xl opacity-50 scale-75 md:scale-100" />
              <div className="w-full h-full min-h-[300px] md:min-h-[450px]">
                <HeadphoneModel mainColor={activeColor.value} />
              </div>
            </div>

            {/* Color Picker Box */}
            <div className="mt-8 glass p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] border-white/10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 w-fit mx-auto">
              <div className="flex items-center gap-4 mb-3 md:mb-4 justify-center">
                <Palette className="size-4 text-primary" />
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-white/60">Choose your aesthetic</span>
              </div>
              <div className="flex gap-3 md:gap-4 justify-center">
                {headphoneColors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setActiveColor(color)}
                    className={cn(
                      "group relative size-10 md:size-12 rounded-full transition-all duration-300",
                      activeColor.name === color.name ? "scale-110 ring-2 ring-primary ring-offset-4 ring-offset-background" : "hover:scale-105"
                    )}
                  >
                    <div className={cn("size-full rounded-full border border-white/10", color.bgClass)} />
                    <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-[8px] md:text-[10px] font-bold uppercase tracking-tighter text-white/50 hidden md:block">
                      {color.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-16 md:py-24 bg-black/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="group p-8 rounded-3xl glass hover:border-primary/50 transition-all duration-500">
              <div className="size-14 bg-primary/20 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                <Cat className="size-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Cat-Ear Audio</h3>
              <p className="text-muted-foreground">
                Playful pointed ears with glowing LED accents that sync with your favorite beats.
              </p>
            </div>
            <div className="group p-8 rounded-3xl glass hover:border-primary/50 transition-all duration-500">
              <div className="size-14 bg-pink-500/20 rounded-2xl flex items-center justify-center mb-6 text-pink-400 group-hover:scale-110 transition-transform">
                <Heart className="size-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Kawaii Comfort</h3>
              <p className="text-muted-foreground">
                Plush, memory foam cushions wrapped in soft faux leather for hours of comfy listening.
              </p>
            </div>
            <div className="group p-8 rounded-3xl glass hover:border-primary/50 transition-all duration-500 md:col-span-2 lg:col-span-1">
              <div className="size-14 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform">
                <Sparkles className="size-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Crystal Beats</h3>
              <p className="text-muted-foreground">
                Professional grade audio quality tuned for clarity, sparkle, and deep immersive bass.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Visualizer Focus */}
      <section id="visualizer" className="py-16 md:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1 aspect-square lg:h-[500px] w-full glass rounded-[2rem] md:rounded-[3rem] p-4 overflow-hidden shadow-2xl flex flex-col items-center min-h-[400px]">
              <div className="w-full h-full">
                <HeadphoneModel mainColor={activeColor.value} />
              </div>
              <div className="mt-auto mb-4 text-[10px] font-medium text-white/30 uppercase tracking-[0.3em]">360° Interactive Aesthetic</div>
            </div>
            <div className="order-1 lg:order-2 space-y-6 md:space-y-8 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold">Every Detail Matters.</h2>
                <p className="text-base md:text-xl text-muted-foreground leading-relaxed">
                  We reimagined the modern headphone to be fun and expressive. From the glowing cat ears to the soft pastel finish, AuraPods are a statement piece.
                </p>
              </div>
              <ul className="space-y-4 text-left">
                {[
                  "Glow-in-the-dark cat ears",
                  "Large, soft padded ear cushions",
                  "Kawaii paw-print touch controls",
                  `Signature ${activeColor.name} finish`
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-base md:text-lg font-medium">
                    <div className="size-2 bg-primary rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-4 w-full flex justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  variant="link" 
                  className="px-0 text-primary text-base md:text-lg group"
                  onClick={() => handleAction("Deep dive")}
                >
                  Explore the design journey
                  <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Storytelling Section */}
      <section className="py-20 md:py-32 bg-black/40">
        <div className="max-w-7xl mx-auto px-6">
          <AiFeatureHighlighter />
        </div>
      </section>

      {/* Specs Section */}
      <section id="specs" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 md:mb-16 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Details</h2>
            <div className="w-20 h-1.5 bg-primary rounded-full mx-auto lg:mx-0" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center sm:text-left">
            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Audio Tech</h4>
              <div className="space-y-3">
                <p className="text-base md:text-lg font-medium">40mm Pro Drivers</p>
                <p className="text-base md:text-lg font-medium">Active Noise Isolation</p>
                <p className="text-base md:text-lg font-medium">Crystal-Clear Mics</p>
                <p className="text-base md:text-lg font-medium">Hi-Res Audio Support</p>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Features</h4>
              <div className="space-y-3">
                <p className="text-base md:text-lg font-medium">RGB Cat Ear Glow</p>
                <p className="text-base md:text-lg font-medium">Touch Gesture Control</p>
                <p className="text-base md:text-lg font-medium">Auto-Pause Sensor</p>
                <p className="text-base md:text-lg font-medium">Foldable Design</p>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Connectivity</h4>
              <div className="space-y-3">
                <p className="text-base md:text-lg font-medium">Bluetooth 5.3</p>
                <p className="text-base md:text-lg font-medium">Multi-device Pairing</p>
                <p className="text-base md:text-lg font-medium">USB-C Quick Charge</p>
                <p className="text-base md:text-lg font-medium">Wired Backup Mode</p>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Battery</h4>
              <div className="space-y-3">
                <p className="text-base md:text-lg font-medium">40 Hours Playback</p>
                <p className="text-base md:text-lg font-medium">30 Hours with RGB</p>
                <p className="text-base md:text-lg font-medium">10 Min = 5 Hours</p>
                <p className="text-base md:text-lg font-medium">Power-Save Mode</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image 
            src={heroImg?.imageUrl || ''} 
            alt="CTA Background" 
            fill 
            className="object-cover opacity-20"
            data-ai-hint="kawaii pink headphones"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 md:space-y-10">
          <h2 className="text-4xl md:text-7xl font-extrabold tracking-tighter">
            Your Aesthetic <br />
            <span className="text-primary">Sonic Journey.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
            Available in 5 dreamy pastel finishes. Includes a cute matching carry case.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <Button 
              size="lg" 
              className="w-full sm:w-auto h-14 md:h-16 px-10 md:px-12 rounded-full text-lg md:text-xl font-bold bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/20"
              onClick={() => handleAction("Purchase")}
            >
              Shop Now — $249
              <ShoppingBag className="ml-2 size-6" />
            </Button>
            <div className="text-sm font-medium text-muted-foreground">
              Free gift with every pre-order
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 md:py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 md:mb-20">
            <div className="space-y-6 sm:col-span-2 flex flex-col items-center sm:items-start text-center sm:text-left">
              <div className="flex items-center gap-2">
                <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">A</span>
                </div>
                <span className="text-xl font-bold">AuraPods</span>
              </div>
              <p className="text-muted-foreground max-w-sm">
                Redefining sound with a playful touch. Express yourself through sound and style.
              </p>
              <div className="flex gap-4">
                <div className="size-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 cursor-pointer transition-colors">
                  <Globe className="size-5" />
                </div>
              </div>
            </div>
            <div className="text-center sm:text-left">
              <h4 className="font-bold mb-6">Collections</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li onClick={() => handleAction("Pastel Series")} className="hover:text-primary cursor-pointer transition-colors">Pastel Series</li>
                <li onClick={() => handleAction("Glow Edition")} className="hover:text-primary cursor-pointer transition-colors">Glow Edition</li>
                <li onClick={() => handleAction("Accessories")} className="hover:text-primary cursor-pointer transition-colors">Accessories</li>
                <li onClick={() => handleAction("Collabs")} className="hover:text-primary cursor-pointer transition-colors">Limited Collabs</li>
              </ul>
            </div>
            <div className="text-center sm:text-left">
              <h4 className="font-bold mb-6">About</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li onClick={() => handleAction("Story")} className="hover:text-primary cursor-pointer transition-colors">Our Story</li>
                <li onClick={() => handleAction("Support")} className="hover:text-primary cursor-pointer transition-colors">Support Hub</li>
                <li onClick={() => handleAction("Shipping")} className="hover:text-primary cursor-pointer transition-colors">Shipping</li>
                <li onClick={() => handleAction("Refunds")} className="hover:text-primary cursor-pointer transition-colors">Refunds</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-xs text-muted-foreground">
            <p>© 2024 AuraPods. Designed for dreamers.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
