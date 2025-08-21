export type TDepositActiveStatus =
  | "active"
  | "deactivate"
  | "pending"
  | "rejected";

export interface TDeposit {
  depositAmount: number;
  totalAmount: number;
  remainingProfitAmount: number;
  _id: string;
  activeStatus: TDepositActiveStatus;
  depositStartDate: string;
  depositEndDate: string;
  lastProfitDistribution: string;
  profitPercent: number;
  monthlyProfitPercent: number;
  transactionId: string;
  paymentMethod: string;
  dipositDuration: number;
  transactionWhere: string;
  reference: string;
  isDeleted: boolean;
  name: string;
}
export interface TAdminDeposit {
  _id: string;
  depositAmount: number;
  totalAmount: number;
  remainingProfitAmount: number;
  userId: string;
  name: string;
  email: string;
  reference: string;
  activeStatus: TDepositActiveStatus;
  depositStartDate: string;
  depositEndDate: string;
  lastProfitDistribution: string;
  profitPercent: number;
  monthlyProfitPercent: number;
  transactionId: string;
  paymentMethod: string;
  dipositDuration: number;
  transactionWhere: string;
}
