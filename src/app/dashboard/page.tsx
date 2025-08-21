"use client";
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import WorkerDashboardMain from "@/components/pages/Dashboard/WorkerDashboard/WorkerDashboardMain";
import UserDashboardMain from "@/components/pages/Dashboard/UserDashboardArea/UserDashboardMain";
import { useRoleBaseComponentRender } from "@/lib/utils/useRoleComponent";
import AdminDashboardMain from "@/components/pages/Dashboard/AdminDashboard/AdminDashboardMain";

const DashboardArea = () => {
  const roleComponentMap = {
    admin: <AdminDashboardMain />,
    worker: <WorkerDashboardMain />,
    user: <UserDashboardMain />,
  };
  const { renderComponent } = useRoleBaseComponentRender(roleComponentMap);

  return (
    <ProtectedRoute>
      <MetaData pageTitle="Trx Gold || Dashboard">
        <div className="rock-dashboard-bg">
          <div className="page-wrapper">
            <Wrapper>{renderComponent()}</Wrapper>
          </div>
        </div>
      </MetaData>
    </ProtectedRoute>
  );
};

export default DashboardArea;
