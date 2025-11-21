'use client';

import { useState, useEffect, useRef, type FormEvent } from 'react';
import { simulateTerminalCommand } from '@/ai/flows/simulate-terminal-commands';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Terminal as TerminalIcon } from 'lucide-react';

type HistoryItem = {
  type: 'command' | 'response' | 'system' | 'error';
  text: string;
};

const initialText = 'Initializing Security Scan... Access Granted.';

export function Terminal() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [command, setCommand] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const endOfHistoryRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setHistory([{ type: 'system', text: initialText.slice(0, i + 1) }]);
      i++;
      if (i >= initialText.length) {
        clearInterval(interval);
        setIsTyping(false);
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    endOfHistoryRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommandSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!command.trim() || isLoading) return;

    const newHistory: HistoryItem[] = [...history, { type: 'command', text: command }];
    setHistory(newHistory);
    setCommand('');
    setIsLoading(true);

    if (command.trim().toLowerCase() === 'clear') {
      setHistory([]);
      setIsLoading(false);
      return;
    }

    try {
      const explanation = await simulateTerminalCommand(command);
      setHistory([...newHistory, { type: 'response', text: explanation }]);
    } catch (error) {
      console.error(error);
      setHistory([...newHistory, { type: 'error', text: 'Error: Could not process command.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const Prompt = () => (
    <span className="text-accent font-code">
      user@cybershield<span className="text-primary">:~$</span>
    </span>
  );

  return (
    <div
      className="bg-black/80 backdrop-blur-lg border border-primary/20 rounded-lg p-4 font-code text-lg h-[60vh] flex flex-col"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex-grow overflow-y-auto pr-2">
        {history.map((item, index) => (
          <div key={index} className={cn({ 'mt-2': index > 0 })}>
            {item.type === 'command' && (
              <div className="flex gap-2">
                <Prompt />
                <p>{item.text}</p>
              </div>
            )}
            {item.type === 'system' && (
              <p className="text-primary">{`> ${item.text}`}</p>
            )}
            {item.type === 'response' && (
              <p className="text-foreground/90 whitespace-pre-wrap">{item.text}</p>
            )}
            {item.type === 'error' && (
              <p className="text-destructive">{item.text}</p>
            )}
          </div>
        ))}
        <div ref={endOfHistoryRef} />
      </div>
      <form onSubmit={handleCommandSubmit} className="flex gap-2 items-center mt-2">
        <Prompt />
        <Input
          ref={inputRef}
          type="text"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          disabled={isTyping || isLoading}
          className="bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 p-0 h-auto font-code text-lg flex-grow"
          autoComplete="off"
          aria-label="Terminal command input"
        />
        {isLoading && <TerminalIcon className="animate-spin h-4 w-4 text-primary" />}
      </form>
    </div>
  );
}
