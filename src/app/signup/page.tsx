import GlitchText from "@/components/glitch-text";
import { SignUpForm } from "./signup-form";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="max-w-md mx-auto py-8">
      <GlitchText text="Create Account" className="text-4xl md:text-5xl font-headline mb-4 text-center" />
      <p className="text-center text-lg text-foreground/70 mb-8">
        Join the hub and start your journey into cybersecurity.
      </p>
      <SignUpForm />
       <p className="mt-8 text-center text-sm text-foreground/60">
        Already have an account?{' '}
        <Link href="/login" className="text-primary hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
