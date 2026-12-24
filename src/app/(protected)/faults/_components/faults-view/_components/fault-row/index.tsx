'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Fault } from '@/features/faults/faults.interface';
import { useResolveFault } from '@/features/faults/resolve-fault/use-resolve-fault';
import { formatDateTime } from '@/lib/formatters';

const SOURCES: Record<Fault['source'], string> = { API: 'Backend', LAB_APP: 'Lab app' };

export function FaultRow({ fault }: { fault: Fault }) {
  const resolve = useResolveFault();
  const { source, message, stack, path, browser, labName, timesSeen, lastSeenAt, createdAt, resolvedAt } = fault;

  return (
    <li className="space-y-2 p-4 text-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p className="font-semibold wrap-anywhere">{message}</p>
          <p className="text-muted-foreground wrap-anywhere">
            {SOURCES[source]}, {path}, {labName ?? 'nobody signed in'}
          </p>
          <p className="text-muted-foreground">
            {timesSeen === 1 ? 'Once' : `${timesSeen} times`}, last {formatDateTime(lastSeenAt)}, first {formatDateTime(createdAt)}
          </p>
        </div>
        {resolvedAt ? (
          <Badge variant="success">Fixed</Badge>
        ) : (
          <Button type="button" variant="outline" size="sm" onClick={() => resolve.mutate(fault.id)} disabled={resolve.isPending}>
            {resolve.isPending ? 'Saving…' : 'Mark as fixed'}
          </Button>
        )}
      </div>
      {resolve.error && (
        <p role="alert" className="text-destructive">
          Not marked as fixed: {resolve.error.message}
        </p>
      )}
      <details>
        <summary className="cursor-pointer text-muted-foreground">Where in the code</summary>
        <pre className="mt-2 overflow-x-auto rounded-md bg-muted p-3 text-xs">{[stack, browser].filter(Boolean).join('\n\n')}</pre>
      </details>
    </li>
  );
}
