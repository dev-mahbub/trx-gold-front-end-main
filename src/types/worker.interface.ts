export interface TWorkerData {
  _id: string;
  joinDate: string; // Consider changing to Date if parsing dates
  commistionActive: boolean;
  accountStatus: "active" | "deactivate" | "pending" | "rejected";
  commisionPercent: number;
  inviteId: string;
  workerLevel: string;
  name: string;
  email: string;
  userId: string;
  referalUserDeposit: string; // Consider changing to a more specific type if possible
  totalDepositAmount: string; // Consider changing to number if numerical operations are needed
  refferalUser: number;
}

interface TWorkerUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface TWorkerReferral {
  _id: string;
  userId: string;
  accountOpenDate: string;
  totalCommission: string;
  referralUser: string;
  email: string;
  workerUser: TWorkerUser;
}
