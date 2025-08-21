
"use client"
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import { useRoleBaseComponentRender } from "@/lib/utils/useRoleComponent";
import UserProfitList from "@/components/pages/profit-list/UserProfitList";
import WorkerProfitList from "@/components/pages/profit-list/WorkerProfitList";
import AdminProfitList from "@/components/pages/profit-list/AdminProfitList";

const ProfitList = () => {
  const roleComponentMap = {
    admin: <AdminProfitList />,
    worker: <WorkerProfitList />,
    user: <UserProfitList />,
  };
  const { renderComponent } = useRoleBaseComponentRender(roleComponentMap);

  return (
    <ProtectedRoute>
      <MetaData pageTitle="Trx Gold || Dashboard">
        <div className="rock-dashboard-bg">
          <div className="page-wrapper">
            <Wrapper>
              {renderComponent()}
            </Wrapper>
          </div>
        </div>
      </MetaData>
    </ProtectedRoute>
  );
};

export default ProfitList;