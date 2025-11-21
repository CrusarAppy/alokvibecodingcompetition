import React from 'react';

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40">
      <div className="container py-4 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <p className="text-sm text-foreground/60">
          &copy; {new Date().getFullYear()} Aalok Hacking Hub. All Rights Reserved.
        </p>
        <p className="text-xs text-foreground/40 mt-2 md:mt-0">
          For educational purposes only. Always act ethically and within the law.
        </p>
      </div>
    </footer>
  );
}
