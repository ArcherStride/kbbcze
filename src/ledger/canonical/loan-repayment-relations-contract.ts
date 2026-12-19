// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export type ExplicitLoanTransactionLink = Readonly<{
  fromCaptureId: string;
  fromSourceRecordKey: string;
  toCaptureId: string;
  toSourceRecordKey: string;
  relationId: string;
  contractVersion: string;
  evidenceSourceRecordKey?: string;
}>;

export type LoanRepaymentRelationResolutionResult = Readonly<{
  status: "canonical-live";
  outcome: "changed" | "unchanged" | "no-admission";
  resolutionId: string | null;
  exactRelationIds: readonly string[];
  settlementGroupIds: readonly string[];
  reason?: string;
}>;
