import GlitchText from "@/components/glitch-text";
import { Terminal } from "./terminal";

export default function TerminalPage() {
  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto py-8">
      <div className="text-center">
        <GlitchText text="Terminal Simulator" className="text-4xl md:text-5xl font-headline mb-4" />
        <p className="text-foreground/70 mb-8">
          Enter a Linux command to get an AI-powered explanation of what it does. Try `ls -la`, `nmap -sV`, or `clear`.
        </p>
      </div>
      <div className="flex-grow">
        <Terminal />
      </div>
    </div>
  );
}
