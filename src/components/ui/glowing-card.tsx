import * as React from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const GlowingCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div ref={ref} className={cn('relative group', className)} {...props}>
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
      <Card className="relative h-full">{children}</Card>
    </div>
  );
});
GlowingCard.displayName = 'GlowingCard';

export { GlowingCard };
