import StackIcon from "@/svg/StackIcon";
import CommissionIconWhite from "@/svg/CommissionIconWhite";
import ProfitIconList from "@/svg/SendMoneyList";
import WithdrawIconWhite from "@/svg/WithdrawIconWhite";
import WithdrawList from "@/svg/WithdrawList";
import SettingIcon from "@/svg/SettingIcon";
import ReferIcon from "@/svg/ReferIcon";
import SalaryIconWhite from "@/svg/SalaryIconWhite";
import DepositWhiteIcon from "@/svg/DepositWhiteIcon";
import BankIconWhite from "@/svg/BankIconWhite";

export interface WorkerMenuItem {
  id: number;
  hasMenu: boolean;
  menuIcon: React.ElementType;
  title: string;
  link: string;
  topborder?: boolean;
}

export const workerMenuData: WorkerMenuItem[] = [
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
    menuIcon: DepositWhiteIcon,
    title: "Add Deposit",
    link: "/add-deposit",
  },
  {
    id: 3,
    hasMenu: true,
    menuIcon: BankIconWhite,
    title: "Deposit List",
    link: "/deposits-list",
  },
  {
    id: 4,
    hasMenu: true,
    menuIcon: ProfitIconList,
    title: "Profit List",
    link: "/profit-list",
  },
  {
    id: 5,
    hasMenu: true,
    menuIcon: SalaryIconWhite,
    title: "Salary List",
    link: "/salary-list",
  },
  {
    id: 6,
    hasMenu: true,
    menuIcon: CommissionIconWhite,
    title: "Commision List",
    link: "/commision-list",
  },
  {
    id: 7,
    hasMenu: true,
    menuIcon: WithdrawIconWhite,
    title: "Withdraw",
    link: "/add-withdraw",
  },
  {
    id: 8,
    hasMenu: true,
    menuIcon: WithdrawList,
    title: "Withdraw List",
    link: "/withdraw-list",
  },
  {
    id: 9,
    hasMenu: true,
    menuIcon: ReferIcon,
    title: "Referral List",
    link: "/referral-list",
  },
  {
    id: 10,
    hasMenu: true,
    topborder: true,
    menuIcon: SettingIcon,
    title: "Settings",
    link: "/profile-settings",
  },
];
