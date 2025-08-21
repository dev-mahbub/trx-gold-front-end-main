import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import cardShape from "../../../../../public/assets/images/rock-shapes/card-shape.png";
import accBalance from "../../../../../public/assets/images/bg/ac-balance-bg.png";
import MoneBagWhite from "@/svg/MoneBagWhite";
import DollarBagWhite from "@/svg/DollarBagWhite";
import DepositWhiteIcon from "@/svg/DepositWhiteIcon";
import WithdrawIconWhite from "@/svg/WithdrawIconWhite";
import { useAppSelector } from "@/redux/hooks";
import { currentLoginUserInfo } from "@/redux/slices/userInfoSlice";
import { useDashboardSummaryQuery } from "@/redux/features/common/commonApi";
import ReferIcon from "@/svg/ReferIcon";
import ReferralCopy from "@/svg/ReferralCopy";
import bgImage from "../../../../../public/assets/images/bg/level-bg.png";
import lavelImg from "../../../../../public/assets/images/icons/level.svg";
import { handleCopy } from "@/lib/utils/handleCopy";
import { setLocaleString } from "@/lib/utils/localeString";
import TransectionIcon from "@/svg/TransectionIcon";
import SalaryIconWhite from "@/svg/SalaryIconWhite";
import PendingIconWhite from "@/svg/PendingIconWhite";
import TimeIconWhite from "@/svg/TimeIconWhite";
import CommissionIconWhite from "@/svg/PercentageIconWhtie";
import WithdrawDollarIconWhite from "@/svg/WithdrawDollarIconWhite";
import useGlobalContext from "@/hooks/use-context";
import profileAvatar from "../../../../../public/assets/images/profile/profile-avater.png";

const WorkerDashboardCart = () => {
  const { setNotificationCount } = useGlobalContext();
  const userInfo = useAppSelector(currentLoginUserInfo);
  const { currentData, isLoading, isError } = useDashboardSummaryQuery(
    userInfo?._id,
    {
      skip: !userInfo?._id,
    }
  );

  const {
    amountAlreadyWithdrawn = "0",
    inviteId = "",
    pendingWithdrawalAmount = "0",
    remainingWithdrawableAmount = "0",
    totalCommisionAmount = "0",
    totalDepositAmount = "0",
    totalDepositTimeCount = "0",
    totalDipositWithProfitAmount = "0",
    totalPendingDepositAmount = "0",
    totalProfitAmount = "0",
    totalReferredUser = "0",
    totalSallaryAmount = "0",
    totalPendingCommisionAmount = "0",
    workerLevel = "",
  } = currentData?.data || {};

  //Set the notification count globally
  useEffect(() => {
    if (currentData?.data?.newNotification) {
      setNotificationCount(currentData?.data?.newNotification as number);
    }
  }, [currentData, setNotificationCount]);
  // Handle error state for the query

  if (isError) {
    return (
      <div className="error-message">
        Error loading dashboard summary. Please try again later.
      </div>
    );
  }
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
          {/* -- Show desktop-screen content -- */}
          <div className="rock-desktop-screen-show">
            <div className="rock-dashboard-level-area">
              <div className="dashboard-card">
                <div className="rock-dashboard-level-wrapper">
                  <div
                    className="rock-dashboard-level-contents"
                    style={{
                      backgroundImage: `url(${bgImage.src})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <div className="thumb">
                      <Image
                        src={lavelImg}
                        priority
                        style={{ width: "100%", height: "auto" }}
                        alt="level"
                      />
                    </div>
                    <div className="content">
                      <span className="lavel">{workerLevel}</span>
                      <h4 className="lavel-title">TRX Leader</h4>
                    </div>
                  </div>
                  <div className="rock-dashboard-referral">
                    <div className="contents">
                      <h4 className="link-title">Referral URL :</h4>
                      <div className="referral-link">
                        <p className="referral-url-copy">{`https://trx-gold.com/auth/register?inviteId=${currentData?.data?.inviteId}`}</p>
                        <button
                          className="referral-url-copy-btn"
                          onClick={() => handleCopy(inviteId)}
                        >
                          <ReferralCopy />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* -- Show desktop-screen content -- */}
          <div className="rock-desktop-screen-show">
            <div className="rock-dashboard-grid worker-grid">
              <div className="rock-account-card-wrapper">
                <h3 className="title">Account Balance</h3>
                <div className="rock-account-card-main">
                  <div className="rock-account-card">
                    <div className="content-inner">
                      <div className="card-content">
                        <h4 className="title">
                          ${setLocaleString(totalDepositAmount)}
                        </h4>
                        <div className="info">
                          <span>
                            <MoneBagWhite />
                          </span>
                          <h5 className="info-text">Deposit Balance</h5>
                        </div>
                      </div>
                      <div className="card-content">
                        <h4 className="title">
                          ${setLocaleString(remainingWithdrawableAmount)}
                        </h4>
                        <div className="info">
                          <span>
                            <DollarBagWhite />
                          </span>
                          <h5 className="info-text">Withdrawable Balance</h5>
                        </div>
                      </div>
                    </div>
                    <div className="card-shape">
                      <Image
                        src={cardShape}
                        style={{ width: "100%", height: "auto" }}
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="rock-account-btn">
                    <Link className="site-btn gradient-btn" href="/add-deposit">
                      <span>
                        <DepositWhiteIcon />
                      </span>{" "}
                      Deposit
                    </Link>
                    <Link
                      className="site-btn outline-opcity-btn"
                      href="/add-withdraw"
                    >
                      <span>
                        <WithdrawIconWhite />
                      </span>{" "}
                      Withdraw Now
                    </Link>
                  </div>
                  <div className="account-bg-shape">
                    <Image
                      src={accBalance}
                      style={{ width: "100%", height: "auto" }}
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div className="rock-single-card-grid-user worker-grid">
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <TransectionIcon />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      ${setLocaleString(totalDipositWithProfitAmount)}
                    </h3>
                    <p className="description">Deposit With Profit</p>
                  </div>
                </div>
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <MoneBagWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(totalProfitAmount)}
                    </h3>
                    <p className="description">Total Profit</p>
                  </div>
                </div>
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <SalaryIconWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(totalSallaryAmount)}
                    </h3>
                    <p className="description">Total Salary</p>
                  </div>
                </div>
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <WithdrawIconWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      ${setLocaleString(pendingWithdrawalAmount)}
                    </h3>
                    <p className="description">Pending Withdraw</p>
                  </div>
                </div>
                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <PendingIconWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(totalPendingDepositAmount)}
                    </h3>
                    <p className="description">Pending Deposit</p>
                  </div>
                </div>

                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <ReferIcon />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      {" "}
                      {totalReferredUser}{" "}
                      {totalReferredUser > 1 ? "Users" : "User"}
                    </h3>
                    <p className="description">Total Referral</p>
                  </div>
                </div>

                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <TimeIconWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      {totalDepositTimeCount}{" "}
                      {totalDepositTimeCount > 1 ? "Times" : "Time"}
                    </h3>
                    <p className="description">Deposit Time</p>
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
                      {setLocaleString(totalCommisionAmount)}
                    </h3>
                    <p className="description">Total Commission</p>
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
                      {setLocaleString(totalPendingCommisionAmount)}
                    </h3>
                    <p className="description">Pending Commission</p>
                  </div>
                </div>

                <div className="rock-single-card">
                  <div className="icon">
                    <span>
                      <WithdrawDollarIconWhite />
                    </span>
                  </div>
                  <div className="content">
                    <h3 className="title">
                      <span>$</span>
                      {setLocaleString(amountAlreadyWithdrawn)}
                    </h3>
                    <p className="description">Amount Already Withdraw</p>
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

export default WorkerDashboardCart;
