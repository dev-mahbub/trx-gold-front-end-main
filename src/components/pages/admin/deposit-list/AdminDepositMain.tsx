"use client";
import React from "react";
import useGlobalContext from "@/hooks/use-context";
import AdminDepositList from "./AdminDepositList";

const AdminDepositMain = () => {
  const { sidebaClose } = useGlobalContext();
  return (
    <>
      <div className={`rock-page-body ${sidebaClose ? "sidebar_close" : ""}`}>
        <div className="container-fluid default-page">
          <div className="row gy-24 gy-xs-16">
            <AdminDepositList />
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDepositMain;
