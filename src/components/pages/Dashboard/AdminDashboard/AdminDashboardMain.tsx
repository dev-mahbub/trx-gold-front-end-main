"use client";
import React from "react";
import useGlobalContext from "@/hooks/use-context";
import AdminDashboardCart from "./AdminDashboardCart";
import AdminDashboardWithdrawList from "./AdminWithdrawList";
import AdminDashboardNavigationMobile from "./AdminDashboardNavigationMobile";

const AdminDashboardMain = () => {
  const { sidebaClose } = useGlobalContext();

  return (
    <>
      {/* sidebar wrapper end */}
      <div className={`rock-page-body ${sidebaClose ? "sidebar_close" : ""}`}>
        {/* <!-- Container-fluid starts--> */}
        <div className="container-fluid default-page">
          <div className="row gy-24 gy-xs-16">
            {/* dashboard cart start */}
            <AdminDashboardCart />
            <AdminDashboardNavigationMobile />
            <AdminDashboardWithdrawList />
          </div>
        </div>
        {/* <!-- Container-fluid Ends--> */}
      </div>
    </>
  );
};

export default AdminDashboardMain;
