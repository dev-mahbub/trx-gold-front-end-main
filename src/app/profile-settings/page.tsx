"use client";
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import UserProfile from "@/components/pages/profile/User";
const PrifileMain = () => {
  return (
    <ProtectedRoute>
      <MetaData pageTitle="Profile | Trx Gold">
        <div className="rock-dashboard-bg">
          <div className="page-wrapper">
            <Wrapper>
              <UserProfile />
            </Wrapper>
          </div>
        </div>
      </MetaData>
    </ProtectedRoute>
  );
};

export default PrifileMain;
