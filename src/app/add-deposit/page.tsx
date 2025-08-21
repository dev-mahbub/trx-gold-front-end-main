
"use client"
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import { useRoleBaseComponentRender } from "@/lib/utils/useRoleComponent";
import UserAddDeposit from "@/components/pages/add-deposit/UserAddDeposit";
import WorkerAddDeposit from "@/components/pages/add-deposit/WorkerAddDeposit";

const DepositMain = () => {
  const roleComponentMap = {
    worker: <WorkerAddDeposit />,
    user:  <UserAddDeposit />,
  };
  const { renderComponent } = useRoleBaseComponentRender(roleComponentMap);

  return (
    <ProtectedRoute>
      <MetaData pageTitle="Trx Gold || Profile">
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

export default DepositMain;

