
"use client"
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import { useRoleBaseComponentRender } from "@/lib/utils/useRoleComponent";
import UserDepositeSuccess from "@/components/pages/deposit-success/UserDepositeSuccess";
import WorkerDepositeSuccess from "@/components/pages/deposit-success/WorkerDepositSuccess";

const DepositSuccess = () => {
  const roleComponentMap = {
    worker: <WorkerDepositeSuccess />,
    user: <UserDepositeSuccess />,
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

export default DepositSuccess;