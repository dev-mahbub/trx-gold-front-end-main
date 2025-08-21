
import NiceSelect from '@/components/common/NiceSelect';
import React, { useEffect } from 'react';
import { useForm } from "react-hook-form";
import { selectGender } from '@/data/dropdown-data';
import ArrowIcon from '@/svg/profile/ArrowIcon';
import { useAppSelector } from '@/redux/hooks';
import { currentLoginUserInfo } from '@/redux/slices/userInfoSlice';
import { toast } from 'sonner';
import { useUpdateProfileMutation } from '@/redux/features/common/commonApi';

const WorkerProfileUpdate = () => {
    const userInfo = useAppSelector(currentLoginUserInfo);
    const [updateProfile] = useUpdateProfileMutation();
    const { register, handleSubmit, setValue, reset, watch } =useForm({
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            country: '',
            gender: '',
            image: '',
            bkashNumber:'',
        }
    });

    const gender = watch('gender');

    // Effect to update form values when userInfo changes
    useEffect(() => {
        if (userInfo) {
            reset({
                firstName: userInfo.firstName || '',
                lastName: userInfo.lastName || '',
                email: userInfo.email || '',
                phone: userInfo.phone || '',
                country: userInfo.country || '',
                gender: userInfo.gender || '',
                image: userInfo.image || '',
                bkashNumber: userInfo.bkashNumber || '',
            });
        }
    }, [userInfo, reset]);

    const onSubmit = async (data: any) => {
        const toastId = toast.loading("Loading...");
        try {
            // Correct variable name
            const updateProfileData = {
                firstName: data.firstName,
                lastName: data.lastName,
                email: 1,
                phone: data.phone,
                country: data.country,
                gender: data.gender,
                image: data.image ,
                bkashNumber:data.bkashNumber
            };
    
            // Ensure userInfo is not null
            if (userInfo && userInfo._id) {
                const res = await updateProfile({ updateProfileData, id: userInfo._id });
                if ('error' in res) {
                    // Handle error
                    toast.success(res?.data?.message, { id: toastId, duration: 2000 });
                } else {
                    toast.success(res?.data?.message, { id: toastId, duration: 2000 });
                }
            }
        } catch (error) { }
    };
    

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row gy-24 gx-20">
                <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="input-label" htmlFor="fname">First Name</label>
                        <div className="input-field">
                            <input type="text" id="firstName" {...register("firstName")} className="box-input" />
                        </div>
                    </div>
                </div>
                <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="input-label" htmlFor="lname">Last Name</label>
                        <div className="input-field">
                            <input type="text" id="lastName" {...register("lastName")} className="box-input" />
                        </div>
                    </div>
                </div>
                <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="input-label" htmlFor="gender">Gender</label>
                        <div className="input-select">
                            <NiceSelect
                                items={selectGender}
                                className=''
                                placeholder='Select Gender'
                                defaultCurrent={selectGender.find(item => item.title === gender)?.id}
                                onChange={(item) => setValue("gender", item.title, { shouldValidate: true })}
                                name='gender'
                                key={gender}
                            />
                        </div>
                    </div>
                </div>
                <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="input-label" htmlFor="email">Email Address</label>
                        <div className="input-field">
                            <input type="email" id="email" {...register("email")} disabled className="box-input" />
                        </div>
                    </div>
                </div>
                <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="input-label" htmlFor="phone">Phone</label>
                        <div className="input-field">
                            <input type="tel" id="phone" {...register("phone")} className="box-input" />
                        </div>
                    </div>
                </div>
                <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="input-label" htmlFor="country">Country</label>
                        <div className="input-field">
                            <input type="tel" id="country" {...register("country")} className="box-input" />
                        </div>
                    </div>
                </div>
                <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                    <div className="rock-single-input">
                        <label className="input-label" htmlFor="bkashnumber">Bkash Number</label>
                        <div className="input-field">
                            <input type="number" id="bkashnumber" {...register("bkashNumber")} className="box-input" />
                        </div>
                    </div>
                </div>
                <div className="col-xxl-12">
                    <div className="rock-input-btn-wrap justify-content-end">
                        <button type="submit" className="site-btn gradient-btn radius-10 xs-w-100">Save Changes
                            <ArrowIcon />
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default WorkerProfileUpdate;
