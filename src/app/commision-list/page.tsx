"use client";
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import WorkerCommisionList from "@/components/pages/commision-list/WorkerCommisionList";
import WorkerPermission from "@/layout/WorkerPermission";

const CommisionList = () => {
  return (
    <ProtectedRoute>
      <WorkerPermission>
        <MetaData pageTitle="Commission || Dashboard">
          <div className="rock-dashboard-bg">
            <div className="page-wrapper">
              <Wrapper>
                <WorkerCommisionList />
              </Wrapper>
            </div>
          </div>
        </MetaData>
      </WorkerPermission>
    </ProtectedRoute>
  );
};

export default CommisionList;
