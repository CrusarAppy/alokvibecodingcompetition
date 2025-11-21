import GlitchText from '@/components/glitch-text';
import { ToolCard } from './tool-card';
import { Network, ShieldCheck, Fingerprint } from 'lucide-react';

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
  return (
    <div className="py-8">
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
  );
}
