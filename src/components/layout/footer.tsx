import React from 'react';
import Link from 'next/link';
import { Github, Twitter, Linkedin } from 'lucide-react';

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/tools', label: 'Tools' },
  { href: '/tips', label: 'Tips' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background/95">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
        <div className="md:col-span-1">
          <Link href="/" className="flex items-baseline space-x-2">
            <span className="font-cursive text-4xl text-primary">Aalok</span>
            <span className="font-headline text-lg text-foreground/80">Hacking Hub</span>
          </Link>
          <p className="text-sm text-foreground/60 mt-2">
            A hub for learning cybersecurity principles in an ethical, controlled environment.
          </p>
        </div>

        <div>
          <h3 className="font-headline text-lg text-primary mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-foreground/60 hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-headline text-lg text-primary mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <Link href="#" className="text-foreground/60 hover:text-primary transition-colors">
              <Github className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link href="#" className="text-foreground/60 hover:text-primary transition-colors">
              <Twitter className="h-6 w-6" />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link href="#" className="text-foreground/60 hover:text-primary transition-colors">
              <Linkedin className="h-6 w-6" />
              <span className="sr-only">LinkedIn</span>
            </Link>
          </div>
        </div>
        
        <div>
          <h3 className="font-headline text-lg text-primary mb-4">Disclaimer</h3>
          <p className="text-xs text-foreground/40">
            All tools and techniques discussed are for educational purposes only. Always act ethically and within the bounds of the law.
          </p>
        </div>

      </div>
      <div className="border-t border-border/40 py-4">
        <p className="text-center text-sm text-foreground/60">
          &copy; {new Date().getFullYear()} Aalok Hacking Hub. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
