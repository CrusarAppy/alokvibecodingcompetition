import { Button } from '@/components/ui/button';
import Link from 'next/link';
import GlitchText from '@/components/glitch-text';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MathExpressionBackground } from '@/components/math-expression-background';

export default function Home() {
  const backgroundImage = PlaceHolderImages.find(p => p.id === "hacker-mask-background");

  return (
    <div className="relative min-h-[calc(100vh-10rem)] flex items-center justify-center overflow-hidden">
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
          <div className="absolute inset-0 bg-black/60 z-0" />
        </>
      )}
      <MathExpressionBackground />
      <div className="relative z-10 text-center p-4">
        <GlitchText text="Aalok" className="text-5xl md:text-7xl lg:text-8xl font-cursive tracking-wider" />
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline tracking-wider uppercase text-primary -mt-2 md:-mt-4">
          Hacking Hub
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
