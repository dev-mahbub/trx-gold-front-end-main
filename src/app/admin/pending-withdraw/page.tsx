"use client";
import AdminPendinWithdrawtMain from "@/components/pages/admin/pending-withdraw/AdminPendingWithdrawMain";
import MetaData from "@/hooks/useMetaData";
import AdminPermission from "@/layout/AdminPermission";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";

const AdminPendingWithdrawArea = () => {
  return (
    <ProtectedRoute>
      <AdminPermission>
        <MetaData pageTitle="Pending Withdraw | Trx Gold">
          <div className="rock-dashboard-bg">
            <div className="page-wrapper">
              <Wrapper>
                <AdminPendinWithdrawtMain />
              </Wrapper>
            </div>
          </div>
        </MetaData>
      </AdminPermission>
    </ProtectedRoute>
  );
};

export default AdminPendingWithdrawArea;
