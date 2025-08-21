import StackIcon from "@/svg/StackIcon";
import ProfitIcon from "@/svg/SendMoneyIcon";
import WithdrawList from "@/svg/WithdrawList";
import SettingIcon from "@/svg/SettingIcon";
import ReferIcon from "@/svg/ReferIcon";
import PendingDepositWhite from "@/svg/PendingDepositWhite";
import PendingWithdrawWhite from "@/svg/PendingWithdrawWhite";
import UsersWhiteIcon from "@/svg/UsersWhiteIcon";
import WorkerWhiteIcon from "@/svg/WorkerWhiteIcon";
import SalaryIconWhite from "@/svg/SalaryIconWhite";
import DepositWhiteIcon from "@/svg/DepositWhiteIcon";
export interface AdminMenuItem {
  id: number;
  hasMenu: boolean;
  menuIcon: React.ElementType;
  title: string;
  link: string;
  topborder?: boolean;
}
export const adminMenuData: AdminMenuItem[] = [
  {
    id: 1,
    hasMenu: true,
    menuIcon: StackIcon,
    title: "Dashboard",
    link: "/dashboard",
  },
  {
    id: 2,
    hasMenu: true,
    menuIcon: PendingDepositWhite,
    title: "Pending Deposit",
    link: "/admin/pending-deposit",
  },
  {
    id: 3,
    hasMenu: true,
    menuIcon: PendingWithdrawWhite,
    title: "Pending Withdraw",
    link: "/admin/pending-withdraw",
  },
  {
    id: 4,
    hasMenu: true,
    menuIcon: UsersWhiteIcon,
    title: "Users",
    link: "/admin/users-list",
  },
  {
    id: 5,
    hasMenu: true,
    menuIcon: WorkerWhiteIcon,
    title: "Workers",
    link: "/admin/worker-list",
  },

  {
    id: 6,
    hasMenu: true,
    menuIcon: SalaryIconWhite,
    title: "Salaries",
    link: "/admin/salary-list",
  },

  {
    id: 7,
    hasMenu: true,
    menuIcon: DepositWhiteIcon,
    title: "Deposits",
    link: "/admin/deposit-list",
  },

  {
    id: 8,
    hasMenu: true,
    menuIcon: WithdrawList,
    title: "Withdraws",
    link: "/admin/withdraw-list",
  },
  {
    id: 9,
    hasMenu: true,
    menuIcon: ProfitIcon,
    title: "Profits",
    link: "/admin/users-profit-list",
  },

  {
    id: 10,
    hasMenu: true,
    menuIcon: ReferIcon,
    title: "Referrals",
    link: "/admin/referral-list",
  },
  {
    id: 11,
    hasMenu: true,
    topborder: true,
    menuIcon: SettingIcon,
    title: "Site Settings",
    link: "/admin/site-settings",
  },
];
