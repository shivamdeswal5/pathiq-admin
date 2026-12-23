export interface PurgeTestDataResponse {
  success: boolean;
  labId: string;
  deletedCounts: {
    reports: number;
    invoices: number;
    patients: number;
    collections: number;
  };
  purgedAt: string;
}
