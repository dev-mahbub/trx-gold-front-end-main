
export interface TWithdraw {
    accountNumber:string;
    approvalStatus:string;
    email:string;
    name:string;
    paymentMethod:string;
    reference:string;
    userId:string;
    withdrawDate:string;
    withdrawalAmount:string;
    _id:string
}
//add withdraw 
export interface TWorkerWithdrawFormInput{
    amount:string;
}