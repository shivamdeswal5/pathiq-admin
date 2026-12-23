import type { ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PageHeadingProps {
  title: string;
  onRefresh: () => void;
  isRefreshing: boolean;
  /** The page's main button. */
  children?: ReactNode;
}

export function PageHeading({ title, onRefresh, isRefreshing, children }: PageHeadingProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-xl font-semibold">{title}</h1>
      <div className="flex gap-2">
        <Button type="button" variant="outline" onClick={onRefresh} disabled={isRefreshing} className="gap-1.5">
          <RefreshCw className={cn('w-4 h-4', isRefreshing && 'animate-spin')} />
          Refresh
        </Button>
        {children}
      </div>
    </div>
  );
}
