import { Button } from '@/components/ui/button';
import Link from 'next/link';
import GlitchText from '@/components/glitch-text';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-10rem)] flex items-center justify-center overflow-hidden">
      <Image
        src="https://picsum.photos/seed/hacker/1920/1080"
        alt="Hacker background"
        fill
        className="object-cover"
        data-ai-hint="hacker"
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative z-10 text-center p-4">
        <GlitchText text="Cyber Shield" className="text-5xl md:text-7xl lg:text-8xl font-headline tracking-wider uppercase" />
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline tracking-wider uppercase text-primary -mt-2 md:-mt-4">
          Ethical Hacking Hub
        </h1>
        <p className="mt-4 text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
          Learn Cybersecurity. Think Like a Hacker. Protect the Web.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild variant="default" size="lg" className="font-bold">
            <Link href="/about">Start Learning</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="font-bold">
            <Link href="/terminal">Try the Terminal</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
