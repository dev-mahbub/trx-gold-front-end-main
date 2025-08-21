"use client";
import React from "react";
import useGlobalContext from "@/hooks/use-context";
import AdminPendingDepositList from "./AdminPendingDepositList";

const AdminPendingDepositMain = () => {
  const { sidebaClose } = useGlobalContext();
  return (
    <>
      <div className={`rock-page-body ${sidebaClose ? "sidebar_close" : ""}`}>
        <div className="container-fluid default-page">
          <div className="row gy-24 gy-xs-16">
            <AdminPendingDepositList />
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminPendingDepositMain;
