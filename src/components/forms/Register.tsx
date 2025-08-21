"use client"
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import ErrorMassage from './ErrorMassage';
import NiceSelect from '../common/NiceSelect';
import { selectGender } from '@/data/dropdown-data';
import { useUserRegisterMutation } from '@/redux/features/auth/authApi';
import { toast } from 'sonner';
import { useAppDispatch } from '@/redux/hooks';
import { verifyToken } from '@/lib/utils/verifyToken';
import { setEmailtoken } from '@/redux/features/auth/emailVerifySlice';
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import NiceSelectTwo from '../common/NiceSelectTwo';
import EyeOpen from '@/svg/EyeOpen';
import EyeClose from '@/svg/EyeClose';

type Option = {
    id: number;
    title: string;
    phoneCode?: string;
};
const Register = () => {
    // State to store country data
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPhoneCode, setSelectedPhoneCode] = useState<string>("+880");
    const dispatch = useAppDispatch();
    const { register, handleSubmit, setValue, formState: { errors }, watch } = useForm();
    const router = useRouter();
    const searchParams = useSearchParams();

    const invitedID = searchParams.get("inviteId");
    const referenceWorkerId = invitedID || '';
    const [userRegister, error] = useUserRegisterMutation();
    console.log("Error message=>", error);
    //handle show password
    const [showPassowrd, setShowPassword] = useState(true);
    const handleShowPassword = () => {
        setShowPassword(!showPassowrd)
    }

    useEffect(() => {
        register("gender");
        register("country");
    }, [register]);

    const onSubmit = async (data: any) => {
        const toastId = toast.loading("Loading...");
        try {
            event?.preventDefault();
            const userCratedData = {
                firstName: data.fname,
                lastName: data.lname,
                email: data.email,
                gender: data.gender || "",
                country: data.country || "",
                phone: data.phone ? selectedPhoneCode + data.phone : "",
                password: data.password,
                reference: referenceWorkerId
            };
            console.log(userCratedData)
            const res = (await userRegister(userCratedData)) as any;
            if ("error" in res) {
                toast.error(res?.error?.data?.message, { id: toastId, duration: 2000 });
            } else {
                const jwtPayload = verifyToken(res?.data?.data);
                if (jwtPayload && "code" in jwtPayload) {
                    dispatch(setEmailtoken({ token: res?.data?.data }));
                    toast.success("Register successful", { id: toastId, duration: 2000 });
                    router.push(`/auth/verify-email`);
                }
            }
        } catch (error) { }
    };

    useEffect(() => {
        register("phone");
    }, [register]);

    //rest countries handler
    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const response = await fetch('https://restcountries.com/v3.1/all');
                const data = await response.json();

                const formattedCountries = data.map((country: any) => {
                    // Ensure phone code format is like +880
                    const phoneCodeRoot = country.idd?.root || '';
                    const phoneCodeSuffix = country.idd?.suffixes ? country.idd.suffixes[0] : '';

                    // Ensure there's only one `+` at the start
                    const phoneCode = phoneCodeRoot ? `${phoneCodeRoot}${phoneCodeSuffix}` : undefined;

                    return {
                        id: country.cca2,
                        title: country.name.common,
                        flag: country.flags?.png,
                        phoneCode: phoneCode, 
                    };
                });

                setCountries(formattedCountries);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching countries:', error);
                setLoading(false);
            }
        };

        fetchCountries();
    }, []);

    // Loading state
    if (loading) {
        return <p>Loading...</p>;
    }
    const handleCountryChange = (selectedCountry: Option) => {
        if (selectedCountry.phoneCode) {
            setSelectedPhoneCode(selectedCountry.phoneCode);
        } else {
            setSelectedPhoneCode("");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row gy-24">
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="rock-input-label" htmlFor="fname">First Name<span>*</span></label>
                        <div className="input-field">
                            <input
                                type="text"
                                id="fname"
                                placeholder="Your first name"
                                {...register("fname", { required: "First Name is required" })}
                            />
                            {errors.fname && <ErrorMassage massage={errors.fname.message} />}
                        </div>
                    </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="rock-input-label" htmlFor="lname">Last Name<span>*</span></label>
                        <div className="input-field">
                            <input
                                type="text"
                                placeholder="Your last name"
                                {...register("lname", { required: "Last Name is required" })}
                            />
                            {errors.lname && <ErrorMassage massage={errors.lname.message} />}
                        </div>
                    </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="rock-input-label" htmlFor="emaila">Email Address<span>*</span></label>
                        <div className="input-field">
                            <input
                                type="email"
                                placeholder="Enter email address"
                                {...register("email", { required: "Email is required" })}
                            />
                            {errors.email && <ErrorMassage massage={errors.email.message} />}
                        </div>
                    </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="rock-input-label" htmlFor="c-select">Select Gender<span>*</span></label>
                        <div className="input-select">
                            <NiceSelect
                                items={selectGender}
                                className=''
                                placeholder='Select Gender'
                                onChange={(item) => setValue("gender", item.title, { shouldValidate: true })}
                                key={1}
                                name='Select Gender'
                            />
                        </div>
                    </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="rock-input-label" htmlFor="c-select">Select Country<span>*</span></label>
                        <div className="input-select input-flag-country">
                            <NiceSelectTwo
                                items={countries}
                                className='flag-select'
                                placeholder='Select Country'
                                onChange={(item: any) => {
                                    setValue("country", item.title, { shouldValidate: true });
                                    handleCountryChange(item);
                                }}
                                key={1}
                                name=''
                            />
                           
                        </div>
                    </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">

                    <div className="rock-single-input">
                        <label className="rock-input-label" htmlFor="phonen">Phone Number<span>*</span></label>
                        <div className="input-field input-group">
                            <span className="input-group-text">{selectedPhoneCode}</span>
                            <input
                                type="text"
                                id="phonen"
                                placeholder="Your phone number"
                                {...register("phone")}
                            />
                        </div>
                       
                    </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="rock-input-label" htmlFor="password">Password<span>*</span></label>
                        <div className="input-field">
                            <input
                                type={!showPassowrd ? 'text' : 'password'}
                                id="password"
                                placeholder="Enter your password"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 6,
                                        message: "Password must be at least 6 characters long"
                                    }
                                })}
                            />
                            <span
                                className='input-icon'
                                onClick={handleShowPassword}
                            >
                                {
                                    showPassowrd ? <EyeOpen /> : <EyeClose />
                                }

                            </span>
                            {errors.password && <ErrorMassage massage={errors.password.message} />}
                        </div>
                    </div>
                </div>
                <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="rock-input-label" htmlFor="cpassword">Confirm Password<span>*</span></label>
                        <div className="input-field">
                            <input
                                type={!showPassowrd ? 'text' : 'password'}
                                id="cpassword"
                                placeholder="Confirm your password"
                                {...register("cpassword", {
                                    validate: value => value === watch("password") || "Passwords do not match"
                                })}
                            />
                            {errors.cpassword && <ErrorMassage massage={errors.cpassword.message} />}
                        </div>
                    </div>
                </div>

            </div>
            <div className="rock-auth-checkbox">
                <input id="terms_condition" type="checkbox" />
                <label className="terms-condition" htmlFor="terms_condition">I agree with <Link href="#">Privacy & Policy</Link> and <Link href="#">Terms & Condition</Link></label>
            </div>
            <div className="rock-auth-bottm">
                <div className="rock-auth-btn">
                    <button className="site-btn gradient-btn xs-w-100" type='submit'>Create Account</button>
                </div>
                <p className="description">Already have an account? <Link className="text-link" href="/">Login</Link></p>
            </div>
        </form>
    );
};

export default Register;
