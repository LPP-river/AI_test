/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GardenPreferences, GardenLayout, generateGardenLayout } from './services/gemini';
import { PreferenceForm } from './components/PreferenceForm';
import { GardenPreview } from './components/GardenPreview';
import { Button } from './components/ui/Button';
import { motion, AnimatePresence } from 'motion/react';
import { Flower2, ArrowLeft, Share2, Download, Menu } from 'lucide-react';

export default function App() {
  const [step, setStep] = useState<'prefs' | 'preview'>('prefs');
  const [prefs, setPrefs] = useState<GardenPreferences | null>(null);
  const [layout, setLayout] = useState<GardenLayout | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async (newPrefs: GardenPreferences) => {
    setIsLoading(true);
    setPrefs(newPrefs);
    try {
      const result = await generateGardenLayout(newPrefs);
      setLayout(result);
      setStep('preview');
    } catch (error) {
      console.error("Generation failed:", error);
      alert("Failed to cultivate your garden. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 glass editorial-shadow">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
              <Flower2 size={24} />
            </div>
            <h1 className="text-xl font-headline font-extrabold italic tracking-tight text-primary">
              Flora & Form
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            {step === 'preview' && (
              <>
                <button className="p-2 text-on-surface/60 hover:text-primary transition-colors">
                  <Share2 size={20} />
                </button>
                <button className="p-2 text-on-surface/60 hover:text-primary transition-colors">
                  <Download size={20} />
                </button>
              </>
            )}
            <button className="p-2 text-on-surface/60 hover:text-primary transition-colors">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-32 px-6">
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {step === 'prefs' ? (
              <motion.div
                key="prefs"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div className="mb-12">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] mb-4 block">Design Studio</span>
                  <h2 className="text-5xl md:text-6xl font-headline font-bold tracking-tighter leading-[0.9] mb-6">
                    Cultivate Your <br />
                    <span className="text-primary italic">Dream Sanctuary.</span>
                  </h2>
                  <p className="text-xl text-on-surface/60 max-w-2xl">
                    Our AI landscape architect transforms your preferences into a bespoke garden layout, complete with zonal planning and botanical visualizations.
                  </p>
                </div>
                <PreferenceForm onSubmit={handleGenerate} isLoading={isLoading} />
              </motion.div>
            ) : (
              <motion.div
                key="preview"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <button 
                  onClick={() => setStep('prefs')}
                  className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest mb-8 hover:gap-3 transition-all"
                >
                  <ArrowLeft size={16} />
                  Back to Studio
                </button>
                {layout && prefs && <GardenPreview layout={layout} style={prefs.style} />}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-outline-variant/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Flower2 size={20} className="text-primary" />
            <span className="font-headline font-bold text-sm">Flora & Form © 2026</span>
          </div>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-on-surface/40">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
