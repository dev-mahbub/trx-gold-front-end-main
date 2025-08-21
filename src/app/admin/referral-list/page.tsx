"use client";
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import AdminWorkerReferralListMain from "@/components/pages/admin/referral-list/AdminWorkerReferralListMain";
import AdminPermission from "@/layout/AdminPermission";
const ReferralList = () => {
  return (
    <ProtectedRoute>
      <AdminPermission>
        <MetaData pageTitle="Referrals || Dashboard">
          <div className="rock-dashboard-bg">
            <div className="page-wrapper">
              <Wrapper>
                <AdminWorkerReferralListMain />
              </Wrapper>
            </div>
          </div>
        </MetaData>
      </AdminPermission>
    </ProtectedRoute>
  );
};

export default ReferralList;
