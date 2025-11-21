import GlitchText from "@/components/glitch-text";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export default function AboutPage() {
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
      <div className="relative z-10 max-w-4xl mx-auto p-8 bg-card/50 backdrop-blur-sm rounded-lg border border-primary/20">
        <GlitchText text="About Ethical Hacking" className="text-4xl md:text-5xl font-headline mb-8 text-center" />

        <div className="space-y-6 text-foreground/80 leading-relaxed">
          <section>
            <h2 className="font-headline text-3xl text-primary mb-3">What is Ethical Hacking?</h2>
            <p>
              Ethical hacking, also known as penetration testing, intrusion testing, or red teaming, is an authorized practice of bypassing system security to identify potential data breaches and threats in a network. Unlike malicious hacking, this process is planned, approved, and more importantly, legal.
            </p>
            <p className="mt-2">
              Ethical hackers aim to improve the security of an organization's systems. They use the same tools and techniques as malicious hackers but with the permission of the authorized party. The goal is to find vulnerabilities and report them to the organization so they can be fixed before a real attacker discovers them.
            </p>
          </section>

          <section>
            <h2 className="font-headline text-3xl text-primary mb-3">The Purpose of Ethical Hacking</h2>
            <p>
              The primary purpose of ethical hacking is to evaluate the security of a system or network. It helps to:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 pl-4">
              <li>Discover vulnerabilities from an attacker's viewpoint to fix them.</li>
              <li>Implement a secure network that prevents security breaches.</li>
              <li>Defend national security by protecting data from terrorists.</li>
              <li>Gain the trust of customers and investors by ensuring the security of their products and data.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-headline text-3xl text-primary mb-3">Legal and Ethical Boundaries</h2>
            <p>
              Ethical hacking is strictly bound by a code of conduct and legal agreements. Every ethical hacker must adhere to the following rules:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 pl-4">
              <li><strong>Obtain explicit permission:</strong> Always get approval from the organization before performing any kind of security assessment.</li>
              <li><strong>Respect privacy:</strong> The ethical hacker's assessment should not compromise the privacy of the organization or its users.</li>
              <li><strong>Report all findings:</strong> Transparently report all discovered vulnerabilities and security insights to the organization.</li>
              <li><strong>Leave no trace:</strong> After the assessment, erase all traces of the hack to prevent malicious actors from using the identified entry points.</li>
            </ul>
            <p className="mt-2 font-bold text-accent">
              This hub is dedicated to teaching these principles. We do not condone or support any illegal hacking activities.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
