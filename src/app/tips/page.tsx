import GlitchText from '@/components/glitch-text';
import { GlowingCard } from '@/components/ui/glowing-card';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { KeyRound, ShieldAlert, Wifi, LockKeyhole } from 'lucide-react';

const tips = [
  {
    title: 'Password Safety',
    icon: <KeyRound className="h-8 w-8 text-accent" />,
    content: "Use a long, unique password for every account. Combine letters, numbers, and symbols. Consider using a password manager to securely store them.",
  },
  {
    title: 'Phishing Prevention',
    icon: <ShieldAlert className="h-8 w-8 text-accent" />,
    content: "Be skeptical of unsolicited emails or messages. Don't click on suspicious links or download unknown attachments. Verify the sender's identity before responding.",
  },
  {
    title: 'Network Security Basics',
    icon: <Wifi className="h-8 w-8 text-accent" />,
    content: "Secure your home Wi-Fi with a strong WPA3 password. Avoid using public Wi-Fi for sensitive transactions. A VPN can provide an extra layer of security.",
  },
  {
    title: 'Enable 2FA/MFA',
    icon: <LockKeyhole className="h-8 w-8 text-accent" />,
    content: "Enable Two-Factor or Multi-Factor Authentication whenever possible. This adds a critical second layer of security beyond just your password.",
  }
];

export default function TipsPage() {
  return (
    <div className="py-8">
      <GlitchText text="Cybersecurity Tips" className="text-4xl md:text-5xl font-headline mb-4 text-center" />
      <p className="text-center text-lg text-foreground/70 mb-12 max-w-2xl mx-auto">
        Simple, actionable advice to enhance your digital safety and protect your personal information from common threats.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {tips.map((tip) => (
          <GlowingCard key={tip.title}>
            <CardHeader className="flex flex-row items-center gap-4 space-y-0">
              {tip.icon}
              <CardTitle className="font-headline text-2xl text-accent">{tip.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">{tip.content}</p>
            </CardContent>
          </GlowingCard>
        ))}
      </div>
    </div>
  );
}
