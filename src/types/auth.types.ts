//login type
export interface TLoginForm {
  email: string;
  password: string;
}
//add worker type
export interface TAddWorker {
  userId: string;
  workerLevel: string;
  commistionActive?: true;
  commisionPercent?: number;
}
export interface TUpdateWorker {
  workerLevel?: string;
  commistionActive?: true;
  commisionPercent?: number;
}
export interface TCreateSalary {
  userId: string;
  salaryAmount: number;
}

//code type
export interface TCodeType {
  code: string;
}
//forgot change form type
export interface TForgotFormData {
  newPassword: string;
  otpCode: string;
}
//
export interface TResendOTP {
  email: string;
}

//custom error type
export interface CustomError {
  statusCode: number;
  errorMessage?: string;
  message?: string;
  stack?: string | null;
  success: boolean;
}

//user type
export type TGender = "Male" | "Female" | "Others";
export type TRole = "admin" | "user" | "worker";
export type TAccountStatus = "active" | "deactivate" | "pending" | "rejected";
export interface TUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  userId: string;
  image: string;
  phone: string;
  bkashNumber: string;
  gender: TGender;
  country: string;
  role: TRole;
  reference: string;
  accountStatus: TAccountStatus;
  isVerified: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}
//custom error type
export interface TCustomError {
  statusCode: number;
  errorMessage?: string;
  message?: string;
  stack?: string | null;
  success: boolean;
}

export interface TUserData {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  phone: string;
  gender: TGender; // Adjust based on possible values
  accountStatus: TAccountStatus; // Adjust based on possible statuses
  reference: string;
  bkashNumber: string;
  country: string;
  createdAt: string; // Consider changing to Date if parsing dates
  joinDate: string; // Consider changing to Date if parsing dates
  name: string;
}
