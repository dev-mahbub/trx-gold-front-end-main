'use client'
import React from "react";
import useGlobalContext from "@/hooks/use-context";
import UserDashboardCart from "./UserDashboardCart";
import UserDashboardNavigationMobile from "./UserDashboardNavigationMobile";
import DashboardWithdrawList from "./DashboardWithdrawList";

const UserDashboardMain = () => {
  const { sidebaClose } = useGlobalContext();
  return (
    <>
      {/* sidebar wrapper end */}
      <div className={`rock-page-body ${sidebaClose ? 'sidebar_close' : ''}`}>
        {/* <!-- Container-fluid starts--> */}
        <div className="container-fluid default-page">
          <div className="row gy-24 gy-xs-16">
            <UserDashboardCart />
            <UserDashboardNavigationMobile />
            <DashboardWithdrawList />
          </div>
        </div>
        {/* <!-- Container-fluid Ends--> */}
      </div>
    </>
  );
};

export default UserDashboardMain;

