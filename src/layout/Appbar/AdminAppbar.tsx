import React, { useState } from "react";
import DashboardIcon from "@/svg/DashboardIcon";
import DepositWhiteIcon from "@/svg/DepositWhiteIcon";
import SendMoneyList from "@/svg/SendMoneyList";
import SettingIcon from "@/svg/SettingIcon";
import WithdrawIconWhite from "@/svg/WithdrawIconWhite";
import Link from "next/link";
import { usePathname } from "next/navigation";

const AdminAppbar = () => {
  const [activeIcon, setActiveIcon] = useState("home");
  const pathName = usePathname();

  const handleIconClick = (iconName: any) => {
    setActiveIcon(iconName);
  };

  return (
    <div className="rock-bottom-appbar">
      <ul>
        <li className={activeIcon === "home" ? "active" : ""}>
          <Link href="/dashboard" onClick={() => handleIconClick("home")}>
            <span className="icon">
              <DashboardIcon
                fill={"/dashboard" === pathName ? "#FFD700" : "white"}
              />
            </span>
            <span className="text">Home</span>
          </Link>
        </li>
        <li className={activeIcon === "deposit" ? "active" : ""}>
          <Link
            href="/admin/pending-deposit"
            onClick={() => handleIconClick("deposit")}
          >
            <span className="icon">
              <DepositWhiteIcon
                fill={
                  "/admin/pending-deposit" === pathName ? "#FFD700" : "white"
                }
              />
            </span>
            <span className="text">Deposit</span>
          </Link>
        </li>
        <li className={activeIcon === "profit" ? "active" : ""}>
          <Link
            href="/admin/users-profit-list"
            onClick={() => handleIconClick("profit")}
          >
            <span className="icon">
              <SendMoneyList
                fill={
                  "/admin/users-profit-list" === pathName ? "#FFD700" : "white"
                }
              />
            </span>
            <span className="text">Profit</span>
          </Link>
        </li>
        <li className={activeIcon === "withdraw" ? "active" : ""}>
          <Link
            href="/admin/pending-withdraw"
            onClick={() => handleIconClick("withdraw")}
          >
            <span className="icon">
              <WithdrawIconWhite
                fill={
                  "/admin/pending-withdraw" === pathName ? "#FFD700" : "white"
                }
              />
            </span>
            <span className="text">Withdraw</span>
          </Link>
        </li>
        <li className={activeIcon === "settings" ? "active" : ""}>
          <Link
            href="/admin/site-settings"
            onClick={() => handleIconClick("settings")}
          >
            <span className="icon">
              <SettingIcon
                fill={"/admin/site-settings" === pathName ? "#FFD700" : "white"}
              />
            </span>
            <span className="text">Settings</span>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default AdminAppbar;
