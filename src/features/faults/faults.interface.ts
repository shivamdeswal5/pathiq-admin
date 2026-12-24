/** A fault in our own code, without patient details. */
export interface Fault {
  id: string;
  source: 'API' | 'LAB_APP';
  message: string;
  stack: string;
  path: string;
  browser: string | null;
  /** The lab where it happened last. */
  labName: string | null;
  timesSeen: number;
  createdAt: string;
  lastSeenAt: string;
  resolvedAt: string | null;
}
