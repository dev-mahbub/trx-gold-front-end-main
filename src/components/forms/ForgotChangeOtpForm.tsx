"use client"
import { useForgotEmailMutation } from '@/redux/features/auth/authApi';
import { removeSetEmailVerifyToken, useCurrentVerifyToken } from '@/redux/features/auth/emailVerifySlice';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { TForgotFormData } from '@/types';

import { useRouter } from 'next/navigation';
import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { toast } from 'sonner';

const ForgotChangeOtpForm = () => {
    const router = useRouter()
    const dispatch = useAppDispatch()
    const [forgotEmail] = useForgotEmailMutation()
    const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm<TForgotFormData>();

    const token = useAppSelector(useCurrentVerifyToken) as any

    const handleResetPassword: SubmitHandler<TForgotFormData> = async (data) => {
        const toastId = toast.loading("Proccssing...");
        const codeAsNumber = parseInt(data.otpCode);
        try {
            const userInfo = {
                password: data.newPassword,
                code: codeAsNumber,
                token: token
            };
            const res = await forgotEmail(userInfo) as any
            if ('error' in res) {
                toast.error(res?.error?.data?.message, { id: toastId, duration: 2000 })
            }
            else {
                //handle success case
                reset();
                toast.success(res?.data?.message, { id: toastId, duration: 2000 });
                dispatch(removeSetEmailVerifyToken())
                router.push("/")

            }
        } catch (error: any) {
            toast.error(error, { id: toastId, duration: 2000 });
        }
    };
    return (
        <>
            <form onSubmit={handleSubmit(handleResetPassword)}>
                <div className="row justify-content-center">
                    <div className="col-xxl-6">

                    <div className="rock-single-input">
                            <label className="rock-input-label" htmlFor="uemail">OTP Code<span>*</span></label>
                            <div className="input-field">
                            <input
                                    type="number"
                                    placeholder="Enter OTP Code"
                                    {...register("otpCode")}
                                />
                            </div>
                        </div>
                        <div className="rock-single-input">
                            <label className="rock-input-label" htmlFor="uemail">New Password<span>*</span></label>
                            <div className="input-field">
                            <input
                                    type="text"
                                    placeholder="Enter New Password Here"
                                    {...register("newPassword", {
                                        required: "newPassword is required",
                                    })}
                                />
                            </div>
                            {errors.newPassword && (
                                <span className="error-message">
                                    {errors.newPassword.message}
                                </span>
                            )}
                        </div>
                        <div className="rock-auth-btn mt-30 d-flex justify-content-center">
                            <button className="site-btn gradient-btn" type="submit">Reset Password</button>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
};

export default ForgotChangeOtpForm;
