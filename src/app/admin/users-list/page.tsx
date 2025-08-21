"use client";
import AdminAllUserMain from "@/components/pages/admin/users-list/AdminAllUserMain";
import MetaData from "@/hooks/useMetaData";
import AdminPermission from "@/layout/AdminPermission";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
const AdminAllUserArea = () => {
  return (
    <ProtectedRoute>
      <AdminPermission>
        <MetaData pageTitle="Pending Withdraw | Trx Gold">
          <div className="rock-dashboard-bg">
            <div className="page-wrapper">
              <Wrapper>
                <AdminAllUserMain />
              </Wrapper>
            </div>
          </div>
        </MetaData>
      </AdminPermission>
    </ProtectedRoute>
  );
};

export default AdminAllUserArea;
