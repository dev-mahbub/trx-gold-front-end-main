
"use client"
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import { useRoleBaseComponentRender } from "@/lib/utils/useRoleComponent";
import UserWithdrawSuccess from "@/components/pages/withdraw-success/UserWithdrawSuccess";
import WorkerWithdrawSuccess from "@/components/pages/withdraw-success/WorkerWithdrawSuccess";

const DepositList = () => {
  const roleComponentMap = {
    worker: <WorkerWithdrawSuccess />,
    user: <UserWithdrawSuccess />,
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

export default DepositList;