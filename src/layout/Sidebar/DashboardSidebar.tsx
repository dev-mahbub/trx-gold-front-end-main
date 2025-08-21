"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useGlobalContext from "@/hooks/use-context";
import LogOutIcon from "@/svg/LogOutIcon";
import logoGold from "../../../public/assets/images/logo/logo-main.png";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { verifyToken } from "@/lib/utils/verifyToken";
import { currentUserToken, logOut } from "@/redux/features/auth/authSlice";
import { adminMenuData } from "@/data/admin-menu-data";
import { workerMenuData } from "@/data/worker-menu-data";
import { TUser } from "@/types";
import { userMenuData } from "@/data/user-menu-data";
import { usePathname } from "next/navigation";

const DashboardSidebar = () => {
  const dispatch = useAppDispatch();
  const { sidebaClose } = useGlobalContext();
  const token = useAppSelector(currentUserToken);
  const user = verifyToken(token as string) as TUser;
  const rotePath = usePathname();

  // Function to get the correct menu data based on the user's role
  const getMenuData = () => {
    switch (user.role) {
      case "admin":
        return adminMenuData;
      case "worker":
        return workerMenuData;
      default:
        return userMenuData;
    }
  };

  const menuData = getMenuData();
  //logout handler function
  const handleLogout = () => {
    dispatch(logOut());
  };

  return (
    <div className={`rock-sidebar-wrapper ${sidebaClose ? "close_icon" : ""}`}>
      <div className="sidebar-inner">
        <div className="user-sidebar">
          <div className="site-logo">
            <Link href="/dashboard" className="logo logo-gold">
              <Image
                src={logoGold}
                style={{ width: "100%", height: "auto" }}
                priority
                alt="logo not found"
              />
            </Link>
            <div className="back-btn">
              <i className="fa fa-angle-left"></i>
            </div>
          </div>
          <div className="rock-sidebar-sidebar-nav">
            <nav className="user-nav">
              <ul>
                {menuData.map((list) => (
                  <li
                    key={list.id}
                    className={`${list?.topborder ? "separator" : ""} ${
                      list.link === rotePath ? "active" : ""
                    }`}
                  >
                    <Link href={list.link}>
                      {React.createElement(list.menuIcon)}
                      <span>{list.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <div className="rock-sidebar-logout">
          <button className="submit" onClick={handleLogout}>
            <LogOutIcon />
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardSidebar;
