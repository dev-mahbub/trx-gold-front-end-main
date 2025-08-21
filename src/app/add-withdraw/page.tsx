"use client"
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import { useRoleBaseComponentRender } from "@/lib/utils/useRoleComponent";
import AddWorkerWithdrawMain from "@/components/pages/add-withdraw/AddWorkerWithdrawMain";
import AddUserWithdrawMain from "@/components/pages/add-withdraw/AddUserWithdrawMain";

const AddWithdraw = () => {
  const roleComponentMap = {
    worker: <AddWorkerWithdrawMain />,
    user: <AddUserWithdrawMain />,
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

export default AddWithdraw;
