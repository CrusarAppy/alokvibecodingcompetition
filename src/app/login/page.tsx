import GlitchText from "@/components/glitch-text";
import { LoginForm } from "./login-form";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto py-8">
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
  );
}
