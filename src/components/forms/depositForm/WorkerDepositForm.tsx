'use client'
import React, { useState } from 'react';
import ProfitIcon from '@/svg/SendMoneyIcon';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/redux/hooks';
import { toast } from 'sonner';
import { currentLoginUserInfo } from '@/redux/slices/userInfoSlice';
import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { InputFormData } from '@/types';
import { useForm } from 'react-hook-form';
import DollarIconWhite from '@/svg/DollarIconWhite';
import { useAddDepositMutation } from '@/redux/features/common/commonApi';

const WorkerDepositForm = () => {
    const [depositAmount, setDepositAmount] = useState<number | null>(null);
    const [displayError, setDisplayError] = useState(true);
    const userInfo = useAppSelector(currentLoginUserInfo);
    const { register, handleSubmit,setValue, formState: { errors } } = useForm<InputFormData>();
    const router = useRouter();
    const [addDeposit] = useAddDepositMutation();

    // State to store deposit amount
   

    const onSubmit = async (data: InputFormData) => {
        const toastId = toast.loading("Loading...");
        try {
            const userDepositInfo = {
                userId: userInfo?._id,
                depositAmount: parseFloat(data.amount),
                transactionWhere: "",
                paymentMethod: "",
                transactionId: ""
            };
            const res = await addDeposit(userDepositInfo);
            if ("error" in res) {
                // Type guard to check if it's a FetchBaseQueryError
                const fetchError = res.error as FetchBaseQueryError;
                if (fetchError && 'data' in fetchError) {
                    toast.error((fetchError.data as { message: string }).message, {
                        id: toastId,
                        duration: 2000
                    });
                } else {
                    toast.error("An unexpected error occurred.", { id: toastId });
                }
            } else {
                toast.success(res?.data?.message, { id: toastId, duration: 2000 });
                router.push('/deposit-success')
            }
        } catch (err) { }
    };

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="row gy-40">
                    {/*form start*/}
                    <div className="col-xxl-6 col-xl-6 col-lg-6 ">

                        <div className="rock-single-input">
                            <label className="input-label" htmlFor="">Enter Amount</label>
                            <div className="input-field">
                                <input
                                    type="number"
                                    className="box-input"
                                    {...register("amount", {
                                        required: "Please enter the amount you wish to withdraw.",
                                        onChange: (e) => setDepositAmount(e.target.value ? parseFloat(e.target.value) : null)
                                    })}
                                    placeholder='Enter Your Amount'
                                />
                                <span className="input-icon">
                                    <DollarIconWhite />
                                </span>
                            </div>
                            {errors.amount && <p className="error-message">{errors.amount.message}</p>}
                            <p className="input-description">Minimum 10 USD</p>
                        </div>
                    </div>

                    {/*form end*/}
                    <div className="col-xxl-6 col-xl-6 col-lg-6 ">
                        <div className="rock-add-mony-details">
                            <h4 className="title">Review Details</h4>
                            <div className="rock-add-mony-list">
                                <ul>
                                    <li>
                                        <span className="title">Amount</span>
                                        <span className="info">{depositAmount ? `${depositAmount} USD` : "0.00 USD"}</span>
                                    </li>
                                    <li>
                                        <span className="title">Deposit With Profit</span>
                                        <span className="title">{depositAmount ? `${(depositAmount * 2).toFixed(2)} USD` : "0.00 USD"}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="rock-input-btn-wrap justify-content-end">
                        <button 
                         onClick={() => {
                            setValue("amount", "");
                            setDepositAmount(null);
                            setDisplayError(false);
                          }}
                        type="button" className="site-btn outline-opcity-btn xs-w-100">Clear</button>
                        <button type='submit' className="site-btn gradient-btn button-md radius-10 xs-w-100">
                            Proceed to payment
                            <ProfitIcon />
                        </button>
                    </div>
                </div>
            </form>
        </>
    );
};

export default WorkerDepositForm;
