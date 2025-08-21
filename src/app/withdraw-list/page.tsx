
"use client"
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import { useRoleBaseComponentRender } from "@/lib/utils/useRoleComponent";
import AdminProfitList from "@/components/pages/profit-list/AdminProfitList";
import UserWithdrawList from "@/components/pages/withdraw-list/UserWithdrawList";
import WorkerWithdrawList from "@/components/pages/withdraw-list/WorkerWithdrawList";

const WithdrawList = () => {
  const roleComponentMap = {
    admin: <AdminProfitList />,
    worker: <WorkerWithdrawList />,
    user: <UserWithdrawList />,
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

export default WithdrawList;