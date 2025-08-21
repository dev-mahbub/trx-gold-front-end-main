import React, { useEffect } from "react";
import { useAppSelector } from "@/redux/hooks";
import { currentLoginUserInfo } from "@/redux/slices/userInfoSlice";
import ReferIcon from "@/svg/ReferIcon";
import { useDashboardSummaryReportsQuery } from "@/redux/features/admin/adminApi";
import { setLocaleString } from "@/lib/utils/localeString";
import DepositWhiteIcon from "@/svg/DepositWhiteIcon";
import PendingDepositWhite from "@/svg/PendingDepositWhite";
import WithdrawIconWhite from "@/svg/WithdrawIconWhite";
import PendingWithdrawWhite from "@/svg/PendingWithdrawWhite";
import DollarBagWhite from "@/svg/DollarBagWhite";
import CommissionIconWhite from "@/svg/CommissionIconWhite";
import PendingIconWhite from "@/svg/PendingIconWhite";
import DollarIconWhite from "@/svg/DollarIconWhite";
import ProfitIncreaseWhiteIcon from "@/svg/ProfitIncreaseWhiteIcon";
import UsersWhiteIcon from "@/svg/UsersWhiteIcon";
import VerificationIconWhite from "@/svg/VerificationIconWhite";
import ActiveUserWhiteIcon from "@/svg/ActiveUserWhiteIcon";
import WorkerWhiteIcon from "@/svg/WorkerWhiteIcon";
import useGlobalContext from "@/hooks/use-context";
import SalaryIconWhite from "@/svg/SalaryIconWhite";
import Image from "next/image";
import profileAvatar from "../../../../../public/assets/images/profile/profile-avater.png";

const AdminDashboardCart = () => {
  const { setNotificationCount } = useGlobalContext();
  const userInfo = useAppSelector(currentLoginUserInfo);
  const { currentData, isLoading, isError } =
    useDashboardSummaryReportsQuery(undefined);

  // const inviteId = currentData?.data?.inviteId;
  const {
    totalAmountWithProfit = "0",
    totalDepositAmount = "",
    totalPendingDepositAmount = "0",
    totalWithdrawalAmount = "0",
    totalPendingWithdrawalAmount = "0",
    totalUserProfitAmount = "0",
    totalWorkerCommissionAmount = "0",
    totalDepositCount = "0",
    pendingDepositCount = "0",
    pendingWithdrawalCount = "0",
    totalRegisteredUsers = "0",
    totalActiveUsers = "0",
    totalPendingUsers = "0",
    totalSiteStaff = "0",
    totalReferrals = "0",
    totalSalaryAmount = "0",
    totalWorkerPendingCommissionAmount = "0",
    newNotification = 0,
  } = currentData?.data || {};

  useEffect(() => {
    if (newNotification) {
      setNotificationCount(newNotification as number);
    }
  }, [newNotification, setNotificationCount]);

  return (
    <>
      {/* <!-- Show desktop-screen content --> */}
      {isLoading ? (
        <div className="col-xl-12">
          <div
            className="d-flex justify-content-center align-items-center"
            style={{ height: "100vh" }}
          >
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="col-xxl-12">
          <div className="rock-dashboard-card card-small">
            <div className="user-title">
              <span className="rock-profile-avater avater-dashboard">
                <div className="thumb-wrapper">
                  <div className="thumb thumb-dashboard">
                    <Image
                      src={userInfo?.image ? userInfo?.image : profileAvatar}
                      width={40}
                      height={40}
                      alt="profile-avater"
                    />
                  </div>
                </div>
              </span>
              <span>
                {userInfo?.firstName} {userInfo?.lastName}
              </span>
            </div>
            <div className="user-info">
              <p className="user-email">{userInfo?.email}</p>
              <p className="user-country">{userInfo?.country}</p>
            </div>
          </div>
          <div className="rock-desktop-screen-show">
            <div className="rock-dashboard-grid">
              <div className="rock-single-card-grid-user admin-grid">
                {/* Total Deposits Made */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <ProfitIncreaseWhiteIcon />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">{`${totalDepositCount} ${
                      Number(totalDepositCount) > 1 ? "Deposits" : "Deposit"
                    }`}</h3>
                    <p className="description">Total Deposits Made</p>
                  </div>
                </div>

                {/* Total Deposit Amount */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <DepositWhiteIcon />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(totalDepositAmount)}{" "}
                    </h3>
                    <p className="description">Total Deposits</p>
                  </div>
                </div>

                {/* Pending Deposits */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <PendingDepositWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(totalPendingDepositAmount)}
                    </h3>
                    <p className="description">Pending Deposits</p>
                  </div>
                </div>

                {/* Total Withdrawals */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <WithdrawIconWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(totalWithdrawalAmount)}
                    </h3>
                    <p className="description">Total Withdrawals</p>
                  </div>
                </div>

                {/* Pending Withdrawal Amount */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <PendingWithdrawWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(totalPendingWithdrawalAmount)}
                    </h3>
                    <p className="description">Pending Withdrawal Amount</p>
                  </div>
                </div>

                {/* User Profit Total */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <DollarBagWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(totalUserProfitAmount)}
                    </h3>
                    <p className="description">User Profit Total</p>
                  </div>
                </div>

                {/* Worker Commission Pending */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <CommissionIconWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(totalWorkerCommissionAmount)}
                    </h3>
                    <p className="description">Worker Commission</p>
                  </div>
                </div>
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <CommissionIconWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(totalWorkerPendingCommissionAmount)}
                    </h3>
                    <p className="description">Pending Commission</p>
                  </div>
                </div>

                {/* Total Commission */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <PendingIconWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">{`${pendingDepositCount} ${
                      Number(pendingDepositCount) > 1 ? "Requests" : "Request"
                    }`}</h3>

                    <p className="description">Pending Deposit Request</p>
                  </div>
                </div>

                {/* Withdrawable Amount with Profit */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <DollarIconWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(totalAmountWithProfit)}
                    </h3>
                    <p className="description">Diposit With Profit</p>
                  </div>
                </div>

                {/* Total Referrals */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <ReferIcon />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      {totalReferrals}{" "}
                      {Number(totalReferrals) > 1 ? "Referrals" : "Referral"}
                    </h3>
                    <p className="description">Total Referrals</p>
                  </div>
                </div>

                {/* Total Registered Users */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <UsersWhiteIcon />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      {totalRegisteredUsers}{" "}
                      {Number(totalRegisteredUsers) > 1 ? "Users" : "User"}
                    </h3>
                    <p className="description">Registered Users</p>
                  </div>
                </div>
                {/* Users Pending Approval */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <VerificationIconWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      {totalPendingUsers}{" "}
                      {Number(totalPendingUsers) > 1 ? "Users" : "User"}
                    </h3>
                    <p className="description">Pending Account Verification</p>
                  </div>
                </div>

                {/* Active Users */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <ActiveUserWhiteIcon />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">{totalActiveUsers}</h3>
                    <p className="description">Active Users</p>
                  </div>
                </div>

                {/* Total Workers */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <WorkerWhiteIcon />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">{totalSiteStaff}</h3>
                    <p className="description">Total Workers</p>
                  </div>
                </div>

                {/* Pending Withdrawal Requests */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <PendingWithdrawWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">{pendingWithdrawalCount}</h3>
                    <p className="description">Pending Withdrawal Requests</p>
                  </div>
                </div>
                {/* Pending Withdrawal Requests */}
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <SalaryIconWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(totalSalaryAmount)}
                    </h3>
                    <p className="description">Total Worker Salary</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminDashboardCart;
