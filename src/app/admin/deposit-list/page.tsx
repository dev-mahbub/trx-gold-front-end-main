"use client";
import AdminDepositMain from "@/components/pages/admin/deposit-list/AdminDepositMain";
import MetaData from "@/hooks/useMetaData";
import AdminPermission from "@/layout/AdminPermission";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
const AllDepositsArea = () => {
  return (
    <ProtectedRoute>
      <AdminPermission>
        <MetaData pageTitle="All Deposit | Trx Gold">
          <div className="rock-dashboard-bg">
            <div className="page-wrapper">
              <Wrapper>
                <AdminDepositMain />
              </Wrapper>
            </div>
          </div>
        </MetaData>
      </AdminPermission>
    </ProtectedRoute>
  );
};

export default AllDepositsArea;
