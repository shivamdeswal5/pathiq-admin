import type { Tenant } from '@/features/tenants/tenants.interface';

/** Props of the windows that change one lab. */
export interface LabWindowProps {
  lab: Tenant;
  onClose: () => void;
  /** Called with what happened, once the server has confirmed it. */
  onDone: (message: string) => void;
}
