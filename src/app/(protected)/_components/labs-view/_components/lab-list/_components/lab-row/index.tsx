import type { NoticeMessage } from '@/components/shared/notice';
import type { Tenant } from '@/features/tenants/tenants.interface';
import { toWhatsAppLink } from '@/lib/whatsapp-link';
import { LabActions } from '../lab-actions';
import { LabPlan } from '../lab-plan';

interface LabRowProps {
  lab: Tenant;
  onNotice: (notice: NoticeMessage) => void;
}

export function LabRow({ lab, onNotice }: LabRowProps) {
  const greeting = `Hello${lab.ownerName ? ` ${lab.ownerName}` : ''}, this is Pathiq, about ${lab.labName}.`;
  const whatsAppLink = toWhatsAppLink(lab.phone, greeting);

  return (
    <tr className="align-top">
      <td className="px-4 py-3 min-w-44">
        <p className="font-semibold">{lab.labName}</p>
        <p className="text-xs text-muted-foreground">{lab.city}</p>
      </td>
      <td className="px-4 py-3 text-xs space-y-0.5">
        <p className="text-sm">{lab.ownerName ?? <span className="text-destructive">No owner account</span>}</p>
        {lab.ownerEmail && <p className="text-muted-foreground">{lab.ownerEmail}</p>}
        <p className="flex gap-2 text-muted-foreground whitespace-nowrap">
          {lab.phone || 'No phone number'}
          {whatsAppLink && (
            <a href={whatsAppLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline">
              WhatsApp
            </a>
          )}
        </p>
      </td>
      <td className="px-4 py-3">
        <LabPlan lab={lab} />
      </td>
      <td className="px-4 py-3">
        <LabActions lab={lab} onNotice={onNotice} />
      </td>
    </tr>
  );
}
