"use client";
import React from "react";
import Image from "next/image";
import profileImg from "../../../public/assets/images/dashboard/user/profile.png";
import useGlobalContext from "@/hooks/use-context";
import SettingsIcon from "@/svg/SettingsIcon";
import LogoutRedIcon from "@/svg/LogoutRedIcon";
import LeftArrowIcon from "@/svg/LeftArrowIcon";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { logOut } from "@/redux/features/auth/authSlice";
import Link from "next/link";
import Notification from "./components/Notification";
import logo from "../../../public/assets/images/logo/logo-main.png";
import { currentLoginUserInfo } from "@/redux/slices/userInfoSlice";
import UsersWhiteIcon from "@/svg/UsersWhiteIcon";
import UserIconWhite from "@/svg/UserIconWhite";

const DashboardHeaderSticky = () => {
  const userInfo = useAppSelector(currentLoginUserInfo);
  const { sidebaClose, handleToggleSidebar } = useGlobalContext();
  const dispatch = useAppDispatch();

  //logout handler function
  const handleLogout = () => {
    dispatch(logOut());
  };

  return (
    <>
      <div
        id="dashboard-sticky"
        className={`rock-page-header ${sidebaClose ? "close_icon" : ""}`}
      >
        <div className="rock-dashboard-header">
          <div className="header-left-content">
            {/* <!-- Show desktop-screen content --> */}
            <div className="rock-desktop-screen-show">
              <div className="content-inner">
                <button
                  onClick={handleToggleSidebar}
                  className="toggle-sidebar"
                >
                  <span className="bar-icon">
                    <LeftArrowIcon />
                  </span>
                </button>
                <div className="current-status">
                  <h4 className="title">Dashboard</h4>
                </div>
              </div>
            </div>
            {/* <!-- Show mobile-screen content --> */}
            <div className="rock-mobile-screen-show">
              <div className="rock-sidebar-logo">
                <Link href="/dashboard">
                  <Image
                    src={logo}
                    style={{ width: "100%", height: "auto" }}
                    alt="logo"
                  />
                </Link>
              </div>
            </div>
          </div>
          <div className="header-right-content">
            <div className="user-action">
              <ul>
                <li>
                  <Notification />
                </li>
              </ul>
            </div>
            <div className="user-profile">
              <div className="user-profile-drop">
                <div className="user-profile-drop">
                  <div className="dropdown">
                    <button
                      className="rock-profile-avater avater-dashboard "
                      data-bs-toggle="dropdown"
                    >
                      <div className="thumb-wrapper">
                        <div className="thumb thumb-dashboard">
                          <Image
                            src={userInfo?.image ? userInfo?.image : profileImg}
                            width={30}
                            height={30}
                            alt="user-profile img not found"
                          />
                        </div>
                      </div>
                    </button>
                    <div className="dropdown-menu">
                      <div className="dropdown-info-list">
                        <ul>
                          <li>
                            <Link href="/profile-settings">
                              <div className="content">
                                <div className="icon">
                                  <UserIconWhite />
                                </div>
                                <div className="info">
                                  <span>Profile</span>
                                </div>
                              </div>
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div className="user-logout">
                        <button
                          onClick={handleLogout}
                          className="user-logout-btn"
                        >
                          <LogoutRedIcon />
                          <span>Logout</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardHeaderSticky;
