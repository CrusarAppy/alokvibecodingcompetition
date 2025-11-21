import GlitchText from "@/components/glitch-text";
import { ContactForm } from "./contact-form";

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <GlitchText text="Contact Us" className="text-4xl md:text-5xl font-headline mb-4 text-center" />
      <p className="text-center text-lg text-foreground/70 mb-12">
        Have questions or feedback? Drop a line. We'd love to hear from you.
      </p>
      <ContactForm />
    </div>
  );
}
