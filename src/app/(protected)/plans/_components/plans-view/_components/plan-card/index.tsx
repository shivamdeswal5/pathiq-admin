import { Check, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { PlatformPlan } from '@/features/plans/plans.interface';
import { formatRupees } from '@/lib/formatters';
import { ENTITLEMENT_SWITCHES } from '@/lib/plan-entitlements';
import { cn } from '@/lib/utils';

interface PlanCardProps {
  plan: PlatformPlan;
  onEdit: () => void;
}

export function PlanCard({ plan, onEdit }: PlanCardProps) {
  const { max_staff_members: maxStaff, max_samples_per_month: maxSamples } = plan.featureEntitlements;

  return (
    <section className="flex flex-col gap-4 p-5 bg-card rounded-xl border border-border">
      <div className="space-y-1">
        <h2 className="flex flex-wrap items-center gap-2 text-lg font-semibold">
          {plan.name}
          {!plan.isActive && <Badge variant="destructive">Switched off</Badge>}
          {!plan.isPublic && <Badge variant="outline">Hidden</Badge>}
        </h2>
        {plan.description && <p className="text-sm text-muted-foreground">{plan.description}</p>}
      </div>
      <p>
        <span className="text-2xl font-bold tabular-nums">{formatRupees(plan.monthlyPriceInr)}</span>
        <span className="text-sm text-muted-foreground"> a month, or {formatRupees(plan.yearlyPriceInr)} a year</span>
      </p>
      <ul className="flex-1 space-y-1.5 text-sm">
        <li>{maxStaff ? `Up to ${maxStaff} staff` : 'No staff limit set'}</li>
        <li>{maxSamples ? `Up to ${maxSamples.toLocaleString('en-IN')} samples a month` : 'No sample limit set'}</li>
        {ENTITLEMENT_SWITCHES.map(({ key, label }) => {
          const isIncluded = plan.featureEntitlements[key] === true;
          const Icon = isIncluded ? Check : X;
          return (
            <li key={key} className={cn('flex items-center gap-2', !isIncluded && 'text-muted-foreground line-through')}>
              <Icon className={cn('w-4 h-4 shrink-0', isIncluded && 'text-primary')} aria-label={isIncluded ? 'Included' : 'Not included'} />
              {label}
            </li>
          );
        })}
      </ul>
      <Button type="button" variant="outline" onClick={onEdit}>
        Edit {plan.name}
      </Button>
    </section>
  );
}
