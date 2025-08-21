"use client";
import AdminAllWithdrawMain from "@/components/pages/admin/withdraw-list/AdminAllWithdrawMain";
import MetaData from "@/hooks/useMetaData";
import AdminPermission from "@/layout/AdminPermission";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";

const AdminAllWithdrawArea = () => {
  return (
    <ProtectedRoute>
      <AdminPermission>
        <MetaData pageTitle="All Withdraw | Trx Gold">
          <div className="rock-dashboard-bg">
            <div className="page-wrapper">
              <Wrapper>
                <AdminAllWithdrawMain />
              </Wrapper>
            </div>
          </div>
        </MetaData>
      </AdminPermission>
    </ProtectedRoute>
  );
};

export default AdminAllWithdrawArea;
