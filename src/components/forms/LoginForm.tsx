"use client";
import { verifyToken } from "@/lib/utils/verifyToken";
import { useLoginMutation } from "@/redux/features/auth/authApi";
import { currentUserToken, setUser } from "@/redux/features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import ErrorMassage from "./ErrorMassage";
import ErrorMassageTwo from "./ErrorMassageTwo";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { TLoginForm } from "@/types";
import { isCustomError } from "@/hooks/custom-error";
import EyeOpen from "@/svg/EyeOpen";
import EyeClose from "@/svg/EyeClose";

const LoginForm = () => {
  const dispatch = useAppDispatch();
  const token = useAppSelector(currentUserToken);
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue, // to set input field values
  } = useForm<TLoginForm>();
  const [login, { error, isLoading }] = useLoginMutation();
  const router = useRouter();

  // Handle show password
  const [showPassword, setShowPassword] = useState(true);
  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  useEffect(() => {
    if (token) {
      router.push("/dashboard");
    }
  }, [token, router]);

  const onSubmit = async (data: TLoginForm) => {
    const userInfo = {
      email: data.email,
      password: data.password,
    };
    try {
      const res = await login(userInfo).unwrap();
      console.log(userInfo);
      const user = verifyToken(res.data);
      dispatch(setUser({ user, token: res.data }));
      if (user) {
        dispatch(setUser({ token: res?.data }));
        toast.success(res?.message);
        router.push(`/dashboard`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Pre-fill input fields for specific roles
  const handlePreFill = (role: "admin" | "worker" | "user") => {
    const credentials = {
      admin: { email: "admin@gmail.com", password: "111111" },
      worker: { email: "worker1@gmail.com", password: "111111" },
      user: { email: "user3@gmail.com", password: "111111" },
    };
    setValue("email", credentials[role].email);
    setValue("password", credentials[role].password);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="row justify-content-center">
          <div className="col-xxl-6">
            <div className="rock-single-input">
              <label className="rock-input-label" htmlFor="uemail">
                Email<span>*</span>
              </label>
              <div className="input-field">
                <input
                  {...register("email", {
                    required: "Email Address is required",
                  })}
                  placeholder="Enter your email"
                />
              </div>
              {errors.email && <ErrorMassage massage={errors.email.message} />}
            </div>
            <div className="rock-single-input">
              <label className="rock-input-label" htmlFor="password">
                Password<span>*</span>
              </label>
              <div className="input-field">
                <input
                  type={!showPassword ? "text" : "password"}
                  {...register("password", {
                    required: "Password is required",
                  })}
                  placeholder="Enter your password"
                />
                <span className="input-icon" onClick={handleShowPassword}>
                  {showPassword ? <EyeOpen /> : <EyeClose />}
                </span>
              </div>
              {errors.password && (
                <ErrorMassage massage={errors.password.message} />
              )}
            </div>
            <div className="row">
              <div className="col d-flex align-items-center">
                {isCustomError(error) && (
                  <ErrorMassageTwo
                    massage={
                      error.data.errorMessage ||
                      error.data.message ||
                      "An error occurred"
                    }
                  />
                )}
              </div>
              <div className="col d-flex justify-content-end align-items-center">
                <div className="rock-auth-remember-inner">
                  <div className="rock-auth-forgot">
                    <p>
                      <Link href="/auth/forgot-password">Forgot Password</Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="rock-auth-bottm">
              <div className="rock-auth-btn">
                <button
                  className="site-btn gradient-btn"
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? "Logging in..." : "Account Login"}
                </button>
              </div>
              <p className="description">
                {`Don't`} have an account?
                <Link className="text-link" href="/auth/register">
                  {" "}
                  SignUp
                </Link>
              </p>
              <p className="description">For Test Login</p>
            </div>

            {/* New Buttons for pre-filling data */}
            <div className="role-login-buttons">
              <button
                type="button"
                onClick={() => handlePreFill("admin")}
                className="role-btn"
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => handlePreFill("worker")}
                className="role-btn"
              >
                Worker
              </button>
              <button
                type="button"
                onClick={() => handlePreFill("user")}
                className="role-btn"
              >
                User
              </button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default LoginForm;
