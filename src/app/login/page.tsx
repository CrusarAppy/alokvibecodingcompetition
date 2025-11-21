import GlitchText from "@/components/glitch-text";
import { LoginForm } from "./login-form";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LoginPage() {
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
          <div className="absolute inset-0 bg-black/80 z-0" />
        </>
      )}
      <div className="relative z-10 max-w-md w-full p-8 bg-card/50 backdrop-blur-sm rounded-lg border border-primary/20">
        <GlitchText text="Login" className="text-4xl md:text-5xl font-headline mb-4 text-center" />
        <p className="text-center text-lg text-foreground/70 mb-8">
          Access your account to continue your hacking journey.
        </p>
        <LoginForm />
        <p className="mt-8 text-center text-sm text-foreground/60">
          Don't have an account?{' '}
          <Link href="/signup" className="text-primary hover:underline">
            Sign up now
          </Link>
        </p>
      </div>
    </div>
  );
}
