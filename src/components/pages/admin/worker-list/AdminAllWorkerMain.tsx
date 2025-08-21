"use client";
import React from "react";
import useGlobalContext from "@/hooks/use-context";
import AdminAllWorkerList from "./AdminAllWorkerList";
const AdminAllWorkerMain = () => {
  const { sidebaClose } = useGlobalContext();
  return (
    <>
      <div className={`rock-page-body ${sidebaClose ? "sidebar_close" : ""}`}>
        <div className="container-fluid default-page">
          <div className="row gy-24 gy-xs-16">
            <AdminAllWorkerList />
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminAllWorkerMain;
