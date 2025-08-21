
"use client"
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import { useRoleBaseComponentRender } from "@/lib/utils/useRoleComponent";
import UserDepositListMain from "@/components/pages/deposits-list/UserDepositListMain";
import WorkerDepositListMain from "@/components/pages/deposits-list/WorkerDepositListMain";

const DepositList = () => {
  const roleComponentMap = {
    worker: <WorkerDepositListMain />,
    user: <UserDepositListMain />,
  };
  const { renderComponent } = useRoleBaseComponentRender(roleComponentMap);

  return (
    <ProtectedRoute>
      <MetaData pageTitle="Deposit List || Dashboard">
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