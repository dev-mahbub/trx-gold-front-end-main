"use client"
import { useEmailVerifyMutation, useResendCodeMutation } from '@/redux/features/auth/authApi';
import { removeSetEmailVerifyToken, setEmailtoken, useCurrentVerifyToken } from '@/redux/features/auth/emailVerifySlice';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useRouter } from 'next/navigation';
import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { verifyToken } from '@/lib/utils/verifyToken';
import { TCodeType } from '@/types';


const EmailVerify = () => {
    const {
        register,
        handleSubmit,
        reset,
    } = useForm<TCodeType>();
    const dispatch = useAppDispatch();
    const emailVerifyToken = useAppSelector(useCurrentVerifyToken);

    const [emailVerify] = useEmailVerifyMutation();
    const [resendCode] = useResendCodeMutation();

    const router = useRouter();
    const onSubmit: SubmitHandler<TCodeType> = async (data) => {
        const toastId = toast.loading("Verify processing...");
        try {
            const verifyInfo = {
                code: parseInt(data.code),
                token: emailVerifyToken,
            };
            const res = (await emailVerify(verifyInfo)) as any;
            if ("error" in res) {
                // Handle error case
                toast.error(res?.error?.data?.message, { id: toastId, duration: 2000 });
            } else {
                // Handle success case
                dispatch(removeSetEmailVerifyToken())
                router.push("/");
                toast.success(res?.data?.message, { id: toastId, duration: 1000 });
                reset();
            }
        } catch (error) {}
    };

    const handleResendCode = async () => {
        if (emailVerifyToken) {
          const toastId = toast.loading("Code Resending..");
          const jwtPayload = verifyToken(emailVerifyToken) as any;
          const { email } = jwtPayload;
          const verifyInfo = {
            email: email,
          };
          const res = (await resendCode(verifyInfo)) as any;
          if ("error" in res) {
            //handle error case
            toast.error(res?.error?.data?.message, { id: toastId, duration: 2000 });
          } else {
            //handle success case
            dispatch(setEmailtoken({ token: res?.data?.data?.token }));
            toast.success(res?.data?.message, { id: toastId, duration: 1000 });
            reset();
          }
        }
      };

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="row justify-content-center">
                    <div className="col-xxl-6">
                        <div className="rock-single-input">
                            <label className="rock-input-label" htmlFor="femail">Verify Code</label>
                            <div className="input-field">
                                <input
                                    type="number"
                                    placeholder="Enter 6 Digit Code"
                                    {...register("code", {
                                        required: "Code is required",
                                        minLength: {
                                            value: 6,
                                            message: "Code must be 6 digits long"
                                        },
                                        maxLength: {
                                            value: 6,
                                            message: "Code must be 6 digits long"
                                        },
                                    })}
                                />
                            </div>
                            <button onClick={handleResendCode} className="text-[16px] rtx-resend-code inline-block mt-3">Resend Code</button>
                        </div>
                        <div className="rock-auth-btn mt-30 d-flex justify-content-center">
                            <button className="site-btn gradient-btn" type="submit">Email Verify Now</button>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
};

export default EmailVerify;
