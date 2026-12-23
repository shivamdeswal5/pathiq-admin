import { CopyButton } from '@/components/shared/copy-button';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { toWhatsAppLink } from '@/lib/whatsapp-link';

interface OwnerLinkPanelProps {
  ownerName: string | null;
  labName: string;
  phone: string;
  inviteLink: string;
}

/** The single-use link with which an owner chooses their password. It expires (1 hour unless Supabase is set otherwise). */
export function OwnerLinkPanel({ ownerName, labName, phone, inviteLink }: OwnerLinkPanelProps) {
  const message = `Hello${ownerName ? ` ${ownerName}` : ''}, ${labName} is ready on Pathiq. Open this link to choose your password (it works once and expires in about an hour): ${inviteLink}`;
  const whatsAppLink = toWhatsAppLink(phone, message);

  return (
    <div className="space-y-3">
      <p className="text-sm">
        Send this link to the owner now. It works once and expires in about an hour. If it expires, make a new one with
        “Sign-in link” in the list.
      </p>
      <Input readOnly value={inviteLink} onFocus={(event) => event.target.select()} aria-label="Sign-in link" className="font-mono text-xs" />
      <div className="flex flex-wrap gap-2">
        <CopyButton text={inviteLink} label="Copy link" />
        {whatsAppLink && (
          <Button asChild size="sm" className="gap-1.5">
            <a href={whatsAppLink} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="w-4 h-4" />
              Send on WhatsApp
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}
