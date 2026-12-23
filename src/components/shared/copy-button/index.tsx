'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface CopyButtonProps {
  text: string;
  label: string;
}

export function CopyButton({ text, label }: CopyButtonProps) {
  const [result, setResult] = useState<'copied' | 'failed' | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setResult('copied');
    } catch {
      setResult('failed');
    }
  };

  return (
    <Button type="button" variant="outline" size="sm" onClick={copy}>
      {result === 'copied' ? 'Copied' : result === 'failed' ? 'Not copied: select it by hand' : label}
    </Button>
  );
}
