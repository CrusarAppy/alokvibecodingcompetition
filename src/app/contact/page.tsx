import GlitchText from "@/components/glitch-text";
import { ContactForm } from "./contact-form";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export default function ContactPage() {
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
      <div className="relative z-10 max-w-2xl w-full p-8 bg-card/50 backdrop-blur-sm rounded-lg border border-primary/20">
        <GlitchText text="Contact Us" className="text-4xl md:text-5xl font-headline mb-4 text-center" />
        <p className="text-center text-lg text-foreground/70 mb-12">
          Have questions or feedback? Drop a line. We'd love to hear from you.
        </p>
        <ContactForm />
      </div>
    </div>
  );
}
