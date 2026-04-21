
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
  Speaker, 
  Cpu, 
  Shield, 
  Zap,
  Globe,
  Music4,
  Palette,
  Play
} from 'lucide-react';
import { cn } from '@/lib/utils';

const headphoneColors = [
  { name: 'Radiant Purple', value: '#9333E0', bgClass: 'bg-[#9333E0]' },
  { name: 'Midnight Black', value: '#1A1A1A', bgClass: 'bg-[#1A1A1A]' },
  { name: 'Platinum Silver', value: '#D1D5DB', bgClass: 'bg-[#D1D5DB]' },
  { name: 'Navy Blue', value: '#1E3A8A', bgClass: 'bg-[#1E3A8A]' },
  { name: 'Sand Beige', value: '#D2B48C', bgClass: 'bg-[#D2B48C]' },
];

export default function Home() {
  const [activeColor, setActiveColor] = useState(headphoneColors[0]);
  const heroImg = PlaceHolderImages.find(img => img.id === 'aurapods-hero');
  const { toast } = useToast();

  const handleAction = (title: string) => {
    toast({
      title: `${title} initiated`,
      description: "Our store system is currently in preview mode. Stay tuned!",
    });
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="size-10 bg-primary rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">
              <Music4 className="text-white size-6" />
            </div>
            <span className="text-2xl font-bold tracking-tighter">AuraPods</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#visualizer" className="hover:text-primary transition-colors">Visualizer</a>
            <a href="#specs" className="hover:text-primary transition-colors">Specifications</a>
          </div>

          <Button 
            size="lg" 
            className="rounded-full px-8 bg-primary hover:bg-primary/90"
            onClick={() => handleAction("Pre-order")}
          >
            Pre-order
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 blur-[120px] rounded-full animate-pulse delay-1000" />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-[0.2em]">
              <span className="text-primary">New Release</span>
              <span className="w-1 h-1 bg-white/30 rounded-full" />
              <span>Series 1 Pro</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold leading-[0.9]">
              Sound That <br />
              <span className="gradient-text">Feels Like Home.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-md leading-relaxed">
              Experience sound without boundaries. Engineered for the purists, designed for the dreamers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="h-14 px-10 rounded-full text-lg font-bold"
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Started
                <ChevronRight className="ml-2 size-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-14 px-10 rounded-full text-lg border-white/10 hover:bg-white/5"
                onClick={() => handleAction("Watch Film")}
              >
                <Play className="mr-2 size-4 fill-current" />
                Watch Film
              </Button>
            </div>
          </div>

          <div className="relative flex flex-col items-center">
            <div className="relative aspect-square w-full animate-in fade-in zoom-in-95 duration-1000">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent rounded-full blur-3xl opacity-50" />
              <HeadphoneModel mainColor={activeColor.value} />
            </div>

            {/* Color Picker Box */}
            <div className="mt-8 glass p-6 rounded-[2rem] border-white/10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
              <div className="flex items-center gap-4 mb-4">
                <Palette className="size-4 text-primary" />
                <span className="text-xs font-bold uppercase tracking-widest text-white/60">Choose your style</span>
              </div>
              <div className="flex gap-4">
                {headphoneColors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setActiveColor(color)}
                    className={cn(
                      "group relative size-12 rounded-full transition-all duration-300",
                      activeColor.name === color.name ? "scale-110 ring-2 ring-primary ring-offset-4 ring-offset-background" : "hover:scale-105"
                    )}
                  >
                    <div className={cn("size-full rounded-full border border-white/10", color.bgClass)} />
                    <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-[10px] font-bold uppercase tracking-tighter text-white/50">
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
      <section id="features" className="py-24 bg-black/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-3xl glass hover:border-primary/50 transition-all duration-500">
              <div className="size-14 bg-primary/20 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                <Speaker className="size-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Spatial Audio</h3>
              <p className="text-muted-foreground">
                Next-gen acoustic drivers deliver a soundstage that expands in every direction.
              </p>
            </div>
            <div className="group p-8 rounded-3xl glass hover:border-primary/50 transition-all duration-500">
              <div className="size-14 bg-secondary/20 rounded-2xl flex items-center justify-center mb-6 text-secondary group-hover:scale-110 transition-transform">
                <Shield className="size-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Active Silence</h3>
              <p className="text-muted-foreground">
                Six micro-sensors track ambient noise 200 times per second to provide pure isolation.
              </p>
            </div>
            <div className="group p-8 rounded-3xl glass hover:border-primary/50 transition-all duration-500">
              <div className="size-14 bg-primary/20 rounded-2xl flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                <Cpu className="size-7" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Custom Silicon</h3>
              <p className="text-muted-foreground">
                Powered by custom-built chips for ultra-low latency and lossless streaming.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Visualizer Focus */}
      <section id="visualizer" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 h-[500px] glass rounded-[3rem] p-4 overflow-hidden shadow-2xl flex flex-col items-center">
              <HeadphoneModel mainColor={activeColor.value} />
              <div className="mb-4 text-xs font-medium text-white/30 uppercase tracking-[0.3em]">360° Interactive View</div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold">Explore the Design.</h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Every curve, every material, every millimeter has been reconsidered to create the ultimate wearable audio piece. Rotate and discover the craftsmanship behind AuraPods.
                </p>
              </div>
              <ul className="space-y-4">
                {[
                  "Aero-grade aluminum mesh",
                  "Memory foam ear cushions",
                  "Tension-free headband adjustment",
                  `Signature ${activeColor.name} finish`
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg font-medium">
                    <div className="size-2 bg-primary rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button 
                size="lg" 
                variant="link" 
                className="px-0 text-primary text-lg group"
                onClick={() => handleAction("Deep dive")}
              >
                Deep dive into engineering
                <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* AI Storytelling Section */}
      <section className="py-32 bg-black/40">
        <div className="max-w-7xl mx-auto px-6">
          <AiFeatureHighlighter />
        </div>
      </section>

      {/* Specs Section */}
      <section id="specs" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-4">Technical Specifications</h2>
            <div className="w-20 h-1.5 bg-primary rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-6">
              <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Audio Technology</h4>
              <div className="space-y-4">
                <p className="text-lg font-medium">40mm Dynamic Driver</p>
                <p className="text-lg font-medium">Active Noise Cancellation</p>
                <p className="text-lg font-medium">Transparency Mode</p>
                <p className="text-lg font-medium">Adaptive EQ</p>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Sensors</h4>
              <div className="space-y-4">
                <p className="text-lg font-medium">Optical Sensor</p>
                <p className="text-lg font-medium">Position Sensor</p>
                <p className="text-lg font-medium">Case-detect Sensor</p>
                <p className="text-lg font-medium">Accelerometer</p>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Connectivity</h4>
              <div className="space-y-4">
                <p className="text-lg font-medium">Bluetooth 5.3</p>
                <p className="text-lg font-medium">Multi-point Connection</p>
                <p className="text-lg font-medium">USB-C Fast Charging</p>
                <p className="text-lg font-medium">Lossless Audio Support</p>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Battery</h4>
              <div className="space-y-4">
                <p className="text-lg font-medium">30 Hours with ANC</p>
                <p className="text-lg font-medium">50 Hours without ANC</p>
                <p className="text-lg font-medium">5 min = 3 hours playback</p>
                <p className="text-lg font-medium">Wireless Charging</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image 
            src={heroImg?.imageUrl || ''} 
            alt="CTA Background" 
            fill 
            className="object-cover opacity-20"
            data-ai-hint="luxury headphones"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center space-y-10">
          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter">
            Elevate Your <br />
            <span className="text-primary">Sonic Journey.</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto">
            Available in 5 premium finishes. Ships with a premium protective case and lossless audio cable.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <Button 
              size="lg" 
              className="h-16 px-12 rounded-full text-xl font-bold bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/20"
              onClick={() => handleAction("Purchase")}
            >
              Buy Now — $349
              <ShoppingBag className="ml-2 size-6" />
            </Button>
            <div className="text-sm font-medium text-muted-foreground">
              Free 2-day shipping & 14-day returns
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6 col-span-2">
              <div className="flex items-center gap-2">
                <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
                  <Music4 className="text-white size-5" />
                </div>
                <span className="text-xl font-bold">AuraPods</span>
              </div>
              <p className="text-muted-foreground max-w-sm">
                Redefining the auditory landscape with premium design and cutting-edge silicon. Join the revolution in sound.
              </p>
              <div className="flex gap-4">
                <div className="size-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 cursor-pointer transition-colors">
                  <Globe className="size-5" />
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6">Product</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li onClick={() => handleAction("AuraPods Pro")} className="hover:text-primary cursor-pointer transition-colors">AuraPods Pro</li>
                <li onClick={() => handleAction("Compare")} className="hover:text-primary cursor-pointer transition-colors">Compare Models</li>
                <li onClick={() => handleAction("Accessories")} className="hover:text-primary cursor-pointer transition-colors">Accessories</li>
                <li onClick={() => handleAction("Refurbished")} className="hover:text-primary cursor-pointer transition-colors">Refurbished</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li onClick={() => handleAction("Support")} className="hover:text-primary cursor-pointer transition-colors">Contact Support</li>
                <li onClick={() => handleAction("Manuals")} className="hover:text-primary cursor-pointer transition-colors">Manuals</li>
                <li onClick={() => handleAction("Warranty")} className="hover:text-primary cursor-pointer transition-colors">Warranty</li>
                <li onClick={() => handleAction("Store")} className="hover:text-primary cursor-pointer transition-colors">Store Locator</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-sm text-muted-foreground">
            <p>© 2024 AuraPods. All rights reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
