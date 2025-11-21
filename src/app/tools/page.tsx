import GlitchText from '@/components/glitch-text';
import { ToolCard } from './tool-card';
import { Network, ShieldCheck, Fingerprint } from 'lucide-react';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const tools = [
  {
    name: 'Nmap',
    icon: <Network className="h-12 w-12 text-primary" />,
  },
  {
    name: 'Wireshark',
    icon: <Fingerprint className="h-12 w-12 text-primary" />,
  },
  {
    name: 'Burp Suite',
    icon: <ShieldCheck className="h-12 w-12 text-primary" />,
  },
];

export default function ToolsPage() {
  const backgroundImage = PlaceHolderImages.find(p => p.id === "joker-mask-background");
  return (
     <div className="relative min-h-[calc(100vh-10rem)] flex items-center justify-center overflow-hidden py-8">
       {backgroundImage && (
        <>
          <Image
            src={backgroundImage.imageUrl}
            alt={backgroundImage.description}
            fill
            className="object-cover"
            data-ai-hint={backgroundImage.imageHint}
            priority
          />
          <div className="absolute inset-0 bg-black/80 z-0" />
        </>
      )}
      <div className="relative z-10 w-full p-8 bg-card/50 backdrop-blur-sm rounded-lg border border-primary/20">
        <GlitchText text="Cybersecurity Tools" className="text-4xl md:text-5xl font-headline mb-4 text-center" />
        <p className="text-center text-lg text-foreground/70 mb-12 max-w-2xl mx-auto">
          A curated list of industry-standard, legal tools used by cybersecurity professionals for network analysis and vulnerability assessment.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((tool) => (
            <ToolCard key={tool.name} toolName={tool.name} icon={tool.icon} />
          ))}
        </div>
      </div>
    </div>
  );
}
