"use client"
import { useResendCodeMutation } from '@/redux/features/auth/authApi';
import { setEmailtoken } from '@/redux/features/auth/emailVerifySlice';
import { useAppDispatch } from '@/redux/hooks';
import { useRouter } from 'next/navigation';
import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import Link from 'next/link';
import { verifyToken } from '@/lib/utils/verifyToken';
import ErrorMassage from '@/components/forms/ErrorMassage';
import { TResendOTP } from '@/types';

const FotgotForm = () => {
    const router = useRouter();
    const dispatch = useAppDispatch()
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<TResendOTP>();
    const [resendCode] = useResendCodeMutation()
    const onSubmit: SubmitHandler<TResendOTP> = async (data) => {
        const toastId = toast.loading("Sending...")
        try {
            const email = data.email;
            const userInfo = {
                email,
            };
            const res = await resendCode(userInfo) as any
            if ('error' in res) {
                toast.error(res?.error?.data?.message, { id: toastId, duration: 2000 })
            }
            else {
                //handle success case
                dispatch(setEmailtoken({ token: res?.data?.data?.token }));
                const jwtPayload = verifyToken(res?.data?.data?.token) as any;
                toast.success(res?.data?.message, { id: toastId, duration: 2000 });
                reset();
                router.push("/auth/verify-otp");

            }
        } catch (error) {}

    };
    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="row justify-content-center">
                    <div className="col-xxl-6">
                        <div className="rock-single-input">
                            <label className="rock-input-label" htmlFor="femail">Email</label>
                            <div className="input-field">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    {...register("email", { required: "Email is required" })}
                                />
                            </div>
                            {errors.email && <ErrorMassage massage={errors.email.message} />}
                        </div>
                        <div className="rock-auth-btn mt-30 d-flex justify-content-center">
                            <button className="site-btn gradient-btn" type="submit">Email Verify Now</button>
                        </div>
                        <div className="rock-auth-bottm">
                            <p className="description">Already have an account? <Link className="text-link" href="/">Login Now</Link></p>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
};

export default FotgotForm;
