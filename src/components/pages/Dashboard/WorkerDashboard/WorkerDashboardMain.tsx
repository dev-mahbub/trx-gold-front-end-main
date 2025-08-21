"use client";
import React from "react";
import WorkerDashboardCart from "./WorkerDashboardCart";
import WorkerDashboardNavigationMobile from "./WorkerDashboardNavigationMobile";
import useGlobalContext from "@/hooks/use-context";
import WorkerDashboardWithdrawList from "./WorkerWithdrawList";

const WorkerDashboardMain = () => {
  const { sidebaClose } = useGlobalContext();

  return (
    <>
      {/* sidebar wrapper end */}
      <div className={`rock-page-body ${sidebaClose ? "sidebar_close" : ""}`}>
        {/* <!-- Container-fluid starts--> */}
        <div className="container-fluid default-page">
          <div className="row gy-24 gy-xs-16">
            {/* dashboard cart start */}
            <WorkerDashboardCart />

            {/* mobile nav */}
            <WorkerDashboardNavigationMobile />

            {/* dashboard transection list */}
            <WorkerDashboardWithdrawList />
          </div>
        </div>
        {/* <!-- Container-fluid Ends--> */}
      </div>
    </>
  );
};

export default WorkerDashboardMain;
