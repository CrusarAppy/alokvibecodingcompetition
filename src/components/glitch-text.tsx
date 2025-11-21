'use client';

import { cn } from '@/lib/utils';

type GlitchTextProps = {
  text: string;
  className?: string;
};

const GlitchText = ({ text, className }: GlitchTextProps) => {
  return (
    <h1 className={cn('glitch', className)} data-text={text}>
      {text}
    </h1>
  );
};

export default GlitchText;
