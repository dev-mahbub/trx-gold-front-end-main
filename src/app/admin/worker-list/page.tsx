"use client";
import AdminAllWorkerMain from "@/components/pages/admin/worker-list/AdminAllWorkerMain";
import MetaData from "@/hooks/useMetaData";
import AdminPermission from "@/layout/AdminPermission";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";

const AdminAllWorkerArea = () => {
  return (
    <ProtectedRoute>
      <AdminPermission>
        <MetaData pageTitle="Pending Withdraw | Trx Gold">
          <div className="rock-dashboard-bg">
            <div className="page-wrapper">
              <Wrapper>
                <AdminAllWorkerMain />
              </Wrapper>
            </div>
          </div>
        </MetaData>
      </AdminPermission>
    </ProtectedRoute>
  );
};

export default AdminAllWorkerArea;
