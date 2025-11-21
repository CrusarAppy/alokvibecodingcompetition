'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { generateToolDescription } from '@/ai/flows/generate-tool-descriptions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

type ToolCardProps = {
  toolName: string;
  icon: ReactNode;
};

export function ToolCard({ toolName, icon }: ToolCardProps) {
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDescription = async () => {
      setIsLoading(true);
      try {
        const result = await generateToolDescription({ toolName });
        setDescription(result.description);
      } catch (error) {
        console.error('Failed to generate tool description:', error);
        setDescription('Could not load description. Please try again later.');
      }
      setIsLoading(false);
    };

    fetchDescription();
  }, [toolName]);

  return (
    <Card className="bg-card/70 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-colors duration-300 flex flex-col">
      <CardHeader className="flex flex-row items-center gap-4">
        {icon}
        <CardTitle className="font-headline text-3xl text-primary">{toolName}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[75%]" />
          </div>
        ) : (
          <p className="text-foreground/80">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
