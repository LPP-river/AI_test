import React, { useEffect, useState } from 'react';
import { GardenLayout, generateGardenImage, generatePlantImage } from '@/src/services/gemini';
import { Card } from './ui/Card';
import { motion } from 'motion/react';
import { Leaf, Map, Info, Sparkles } from 'lucide-react';

interface GardenPreviewProps {
  layout: GardenLayout;
  style: string;
}

export const GardenPreview = ({ layout, style }: GardenPreviewProps) => {
  const [mainImage, setMainImage] = useState<string | null>(null);
  const [plantImages, setPlantImages] = useState<Record<string, string>>({});
  const [loadingImage, setLoadingImage] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      setLoadingImage(true);
      try {
        const gardenImg = await generateGardenImage(layout.imagePrompt);
        setMainImage(gardenImg);

        // Fetch first plant of each zone for preview
        const plantPromises = layout.zones.map(async zone => {
          const plant = zone.plants[0];
          if (plant) {
            const img = await generatePlantImage(plant, style);
            return { name: plant, url: img };
          }
          return null;
        });

        const results = await Promise.all(plantPromises);
        const imageMap: Record<string, string> = {};
        results.forEach(res => {
          if (res) imageMap[res.name] = res.url;
        });
        setPlantImages(imageMap);
      } catch (error) {
        console.error("Error generating images:", error);
      } finally {
        setLoadingImage(false);
      }
    };

    fetchImages();
  }, [layout, style]);

  return (
    <div className="space-y-16 pb-24">
      <section className="relative">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-4xl font-headline font-bold tracking-tight text-primary mb-2">{layout.title}</h2>
            <p className="text-lg text-on-surface/60 italic font-headline">{layout.description}</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-secondary font-bold text-sm uppercase tracking-widest">
            <Sparkles size={18} />
            AI Generated Concept
          </div>
        </div>

        <Card className="overflow-hidden aspect-video relative group">
          {loadingImage ? (
            <div className="absolute inset-0 bg-surface-container-high animate-pulse flex items-center justify-center">
              <div className="text-center">
                <Leaf className="mx-auto mb-4 text-primary animate-bounce" size={48} />
                <p className="font-headline font-bold text-primary">Visualizing your sanctuary...</p>
              </div>
            </div>
          ) : (
            <img 
              src={mainImage || ''} 
              alt={layout.title} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </Card>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-8">
          <Map className="text-primary" />
          <h3 className="text-2xl font-headline font-bold">Zonal Layout</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {layout.zones.map((zone, idx) => (
            <motion.div
              key={zone.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card variant="low" className="p-8 h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2 block">Zone {idx + 1}</span>
                    <h4 className="text-xl font-headline font-bold">{zone.name}</h4>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
                    {idx + 1}
                  </div>
                </div>
                <p className="text-on-surface/70 mb-8 flex-grow">{zone.description}</p>
                
                <div className="space-y-4">
                  <h5 className="text-xs font-bold uppercase tracking-widest text-on-surface/40">Recommended Flora</h5>
                  <div className="flex flex-wrap gap-2">
                    {zone.plants.map(plant => (
                      <div 
                        key={plant}
                        className="flex items-center gap-2 bg-white/50 px-3 py-1.5 rounded-full text-sm font-medium border border-outline-variant/30"
                      >
                        {plantImages[plant] && (
                          <img 
                            src={plantImages[plant]} 
                            alt={plant} 
                            className="w-6 h-6 rounded-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        )}
                        {plant}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-primary/5 -mx-6 px-6 py-16 rounded-3xl">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <Info className="text-primary" />
            <h3 className="text-2xl font-headline font-bold">Designer Notes</h3>
          </div>
          <Card variant="lowest" className="p-10 border-l-4 border-primary">
            <p className="text-lg leading-relaxed text-on-surface/80 italic">
              "This layout focuses on the {style} aesthetic by balancing structural elements with {layout.zones.length} distinct biological zones. 
              The plant selection is curated to thrive in your specific light conditions while maintaining the desired care level. 
              Consider using local materials for paths and borders to further ground the design in its environment."
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
};
