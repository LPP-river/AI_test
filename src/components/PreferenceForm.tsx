import React, { useState } from 'react';
import { GardenPreferences } from '@/src/services/gemini';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { motion } from 'motion/react';
import { Sun, Cloud, Wind, Sprout, Trees, Flower2, Layout, Ruler, Hammer } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface PreferenceFormProps {
  onSubmit: (prefs: GardenPreferences) => void;
  isLoading: boolean;
}

const styles = [
  { id: 'zen', name: 'Zen Garden', icon: Wind, desc: 'Peaceful, minimalist, rock & sand' },
  { id: 'english', name: 'English Cottage', icon: Flower2, desc: 'Lush, informal, colorful blooms' },
  { id: 'modern', name: 'Modern Minimalist', icon: Layout, desc: 'Clean lines, structural plants' },
  { id: 'tropical', name: 'Tropical Paradise', icon: Trees, desc: 'Bold foliage, exotic vibes' },
];

const sizes = [
  { id: 'balcony', name: 'Balcony / Patio', icon: Ruler },
  { id: 'small', name: 'Small Yard', icon: Ruler },
  { id: 'large', name: 'Large Estate', icon: Ruler },
];

const sunlight = [
  { id: 'full-sun', name: 'Full Sun', icon: Sun },
  { id: 'partial', name: 'Partial Shade', icon: Cloud },
  { id: 'shade', name: 'Full Shade', icon: Cloud },
];

const maintenance = [
  { id: 'low', name: 'Low Maintenance', icon: Sprout },
  { id: 'medium', name: 'Moderate Care', icon: Sprout },
  { id: 'high', name: 'Garden Enthusiast', icon: Sprout },
];

const features = [
  'Water Feature', 'Seating Area', 'Vegetable Patch', 'Fire Pit', 'Outdoor Lighting', 'Native Plants'
];

export const PreferenceForm = ({ onSubmit, isLoading }: PreferenceFormProps) => {
  const [prefs, setPrefs] = useState<GardenPreferences>({
    style: 'modern',
    size: 'small',
    sunlight: 'partial',
    maintenance: 'medium',
    features: [],
  });

  const toggleFeature = (feature: string) => {
    setPrefs(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature],
    }));
  };

  return (
    <div className="space-y-12 pb-20">
      <section>
        <h2 className="text-3xl font-headline font-bold tracking-tight mb-2">The Vision</h2>
        <p className="text-on-surface/60 mb-8">Select a style that resonates with your soul.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {styles.map(style => (
            <Card
              key={style.id}
              variant={prefs.style === style.id ? 'high' : 'lowest'}
              className={cn(
                "p-6 cursor-pointer border-2 transition-all",
                prefs.style === style.id ? "border-primary" : "border-transparent"
              )}
              onClick={() => setPrefs({ ...prefs, style: style.id })}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "p-3 rounded-full",
                  prefs.style === style.id ? "bg-primary text-white" : "bg-surface-container-high text-primary"
                )}>
                  <style.icon size={24} />
                </div>
                <div>
                  <h3 className="font-headline font-bold text-lg">{style.name}</h3>
                  <p className="text-sm text-on-surface/60">{style.desc}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <section>
          <h3 className="text-xl font-headline font-bold mb-6">Space & Light</h3>
          <div className="space-y-6">
            <div>
              <label className="text-xs uppercase tracking-widest font-bold text-on-surface/40 mb-3 block">Garden Size</label>
              <div className="flex gap-2">
                {sizes.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setPrefs({ ...prefs, size: s.id })}
                    className={cn(
                      "flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all",
                      prefs.size === s.id ? "bg-primary text-white" : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"
                    )}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest font-bold text-on-surface/40 mb-3 block">Sunlight Exposure</label>
              <div className="flex gap-2">
                {sunlight.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setPrefs({ ...prefs, sunlight: s.id })}
                    className={cn(
                      "flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all",
                      prefs.sunlight === s.id ? "bg-primary text-white" : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"
                    )}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-headline font-bold mb-6">Care & Details</h3>
          <div className="space-y-6">
            <div>
              <label className="text-xs uppercase tracking-widest font-bold text-on-surface/40 mb-3 block">Maintenance Level</label>
              <div className="flex gap-2">
                {maintenance.map(m => (
                  <button
                    key={m.id}
                    onClick={() => setPrefs({ ...prefs, maintenance: m.id })}
                    className={cn(
                      "flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all",
                      prefs.maintenance === m.id ? "bg-primary text-white" : "bg-surface-container-low text-on-surface hover:bg-surface-container-high"
                    )}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest font-bold text-on-surface/40 mb-3 block">Key Features</label>
              <div className="flex flex-wrap gap-2">
                {features.map(f => (
                  <button
                    key={f}
                    onClick={() => toggleFeature(f)}
                    className={cn(
                      "py-2 px-4 rounded-full text-xs font-bold transition-all border",
                      prefs.features.includes(f) 
                        ? "bg-secondary text-white border-secondary" 
                        : "bg-transparent border-outline-variant text-on-surface/60 hover:border-primary"
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="pt-8 flex justify-center">
        <Button 
          size="lg" 
          className="w-full max-w-md" 
          onClick={() => onSubmit(prefs)}
          disabled={isLoading}
        >
          {isLoading ? "Cultivating your design..." : "Generate Garden Design"}
        </Button>
      </div>
    </div>
  );
};
