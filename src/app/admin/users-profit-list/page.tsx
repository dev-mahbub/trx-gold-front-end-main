"use client";
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import AdminProfitList from "@/components/pages/profit-list/AdminProfitList";
import AdminPermission from "@/layout/AdminPermission";
const AdminAllUserProfitPage = () => {
  return (
    <ProtectedRoute>
      <AdminPermission>
        <MetaData pageTitle="Users Profit || Dashboard">
          <div className="rock-dashboard-bg">
            <div className="page-wrapper">
              <Wrapper>
                <AdminProfitList />
              </Wrapper>
            </div>
          </div>
        </MetaData>
      </AdminPermission>
    </ProtectedRoute>
  );
};

export default AdminAllUserProfitPage;
