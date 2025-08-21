"use client";
import MetaData from "@/hooks/useMetaData";
import Wrapper from "@/layout/DefaultWrapper";
import ProtectedRoute from "@/layout/ProtectedRoute";
import React from "react";
import { useRoleBaseComponentRender } from "@/lib/utils/useRoleComponent";
import AdminSiteSettingsMain from "@/components/pages/admin/site-settings/AdminSiteSettingsMain";
import AdminPermission from "@/layout/AdminPermission";
const AdminSiteSettingsPage = () => {
  const roleComponentMap = {
    admin: <AdminSiteSettingsMain />,
  };
  const { renderComponent } = useRoleBaseComponentRender(roleComponentMap);
  return (
    <ProtectedRoute>
      <AdminPermission>
        <MetaData pageTitle="Trx Gold || Profile">
          <div className="rock-dashboard-bg">
            <div className="page-wrapper">
              <Wrapper>{renderComponent()}</Wrapper>
            </div>
          </div>
        </MetaData>
      </AdminPermission>
    </ProtectedRoute>
  );
};

export default AdminSiteSettingsPage;
