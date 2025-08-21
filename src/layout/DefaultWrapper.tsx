//@refresh
"use client";
import React, { useEffect } from "react";
import { animationCreate } from "@/lib/utils/utils";
import DashboardSidebar from "@/layout/Sidebar/DashboardSidebar";
import DashboardHeaderSticky from "./header/DashboardHeaderSticky";
import AppbarFooterMenu from "./Appbar/AppbarFooterMenu";
if (typeof window !== "undefined") {
  require("bootstrap/dist/js/bootstrap");
}
interface WrapperProps {
  children: React.ReactNode;
}
const Wrapper: React.FC<WrapperProps> = ({ children }) => {
  useEffect(() => {
    setTimeout(() => {
      animationCreate();
    }, 200);
  }, []);

  return (
    <>
      <DashboardHeaderSticky />
      <div className="rock-page-body-wrapper">
        <DashboardSidebar />
        <main>{children}</main>
      </div>
      <AppbarFooterMenu />
    </>
  );
};

export default Wrapper;
