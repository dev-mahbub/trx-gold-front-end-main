import React, { useState } from "react";
import DashboardIcon from "@/svg/DashboardIcon";
import DepositWhiteIcon from "@/svg/DepositWhiteIcon";
import SendMoneyList from "@/svg/SendMoneyList";
import SettingIcon from "@/svg/SettingIcon";
import WithdrawIconWhite from "@/svg/WithdrawIconWhite";
import Link from "next/link";
import { usePathname } from "next/navigation";

const UserAppbar = () => {
  const pathName = usePathname();

  return (
    <div className="rock-bottom-appbar">
      <ul>
        <li className={"/dashboard" === pathName ? "active" : ""}>
          <Link href="/dashboard">
            <span className="icon">
              <DashboardIcon
                fill={"/dashboard" === pathName ? "#FFD700" : "white"}
              />
            </span>
            <span className="text">Home</span>
          </Link>
        </li>
        <li className={"/add-deposit" === pathName ? "active" : ""}>
          <Link href="/add-deposit">
            <span className="icon">
              <DepositWhiteIcon
                fill={"/add-deposit" === pathName ? "#FFD700" : "white"}
              />
            </span>
            <span className="text">Deposit</span>
          </Link>
        </li>
        <li className={"/profit-list" === pathName ? "active" : ""}>
          <Link href="/profit-list">
            <span className="icon">
              <SendMoneyList
                fill={"/profit-list" === pathName ? "#FFD700" : "white"}
              />
            </span>
            <span className="text">Profit</span>
          </Link>
        </li>
        <li className={"/add-withdraw" === pathName ? "active" : ""}>
          <Link href="/add-withdraw">
            <span className="icon">
              <WithdrawIconWhite
                fill={"/add-withdraw" === pathName ? "#FFD700" : "white"}
              />
            </span>
            <span className="text">Withdraw</span>
          </Link>
        </li>
        <li className={"/profile-settings" === pathName ? "active" : ""}>
          <Link href="/profile-settings">
            <span className="icon">
              <SettingIcon
                fill={"/profile-settings" === pathName ? "#FFD700" : "white"}
              />
            </span>
            <span className="text">Settings</span>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default UserAppbar;
