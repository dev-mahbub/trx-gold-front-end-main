"use client";
import {
  useSiteSettingsQuery,
  useUpdateSettingsMutation,
} from "@/redux/features/admin/adminApi";
import { useAppDispatch } from "@/redux/hooks";
import SendMoneyIcon from "@/svg/SendMoneyIcon";
import { TSiteSettings } from "@/types/settings.interface";
import React from "react";
import { useForm } from "react-hook-form";
const AdminSiteSettingsMain = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TSiteSettings>();
  // Site Settings
  const {
    currentData,
    isLoading: settingsLoading,
    isError,
    refetch,
  } = useSiteSettingsQuery(undefined);
  const [updateSiteSetting, { error, isLoading }] = useUpdateSettingsMutation();
  // Show only 5 transactions by default
  const existSettings: Partial<TSiteSettings> = currentData?.data || {};
  const onSubmit = async (data: TSiteSettings) => {
    const id = existSettings?._id;
    const settingsInfo = {
      commisionPercent:
        Number(data.commisionPercent) || existSettings?.commisionPercent,
      minWithdraw: Number(data.minWithdraw) || existSettings?.minWithdraw,
      minDiposit: Number(data.minDiposit) || existSettings?.minDiposit,
      withdrawRequestLimitSingleDay:
        Number(data.withdrawRequestLimitSingleDay) ||
        existSettings?.withdrawRequestLimitSingleDay,
    };
    try {
      const res = await updateSiteSetting({ settingsInfo, id });
    } catch (err) {}
  };

  return (
    <>
      <div className="rock-page-body">
        {/* -- Container-fluid starts-- */}
        <div className="container-fluid default-page">
          <div className="row gy-24">
            <div className="col-xl-12">
              <div className="rock-profile-settings-area">
                <div className="rock-dashboard-card">
                  <div className="rock-dashboard-title-inner">
                    <h3 className="rock-dashboard-tile">Site Settings</h3>
                  </div>
                  <div className="rock-profile-settings-wrapper">
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <div className="row gy-24 gx-20">
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="fname">
                              Commission %
                            </label>
                            <div className="input-field">
                              <input
                                type="number"
                                defaultValue={existSettings?.commisionPercent}
                                {...register("commisionPercent")}
                                className="box-input"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="lname">
                              Minimum Withdraw
                            </label>
                            <div className="input-field">
                              <input
                                type="number"
                                defaultValue={existSettings?.minWithdraw}
                                {...register("minWithdraw")}
                                className="box-input"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="uname">
                              Mimimum Deposit
                            </label>
                            <div className="input-field">
                              <input
                                type="number"
                                defaultValue={existSettings?.minDiposit}
                                {...register("minDiposit")}
                                className="box-input"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="uname">
                              Withdraw Request Per Day Limit
                            </label>
                            <div className="input-field">
                              <input
                                type="number"
                                defaultValue={
                                  existSettings?.withdrawRequestLimitSingleDay
                                }
                                {...register("withdrawRequestLimitSingleDay")}
                                className="box-input"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="col-xxl-12">
                          <div className="rock-input-btn-wrap justify-content-end">
                            <button
                              type="submit"
                              className="site-btn gradient-btn radius-10 xs-w-100"
                            >
                              Save Changes
                              <SendMoneyIcon />
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* -- Container-fluid Ends-- */}
      </div>
    </>
  );
};

export default AdminSiteSettingsMain;
