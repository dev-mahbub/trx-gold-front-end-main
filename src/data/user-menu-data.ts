import StackIcon from '@/svg/StackIcon';
import DollarIconWhite from '@/svg/DollarIconWhite';
import CommissionIconWhite from '@/svg/CommissionIconWhite';
import ProfitIconList from '@/svg/SendMoneyList';
import WithdrawIconWhite from '@/svg/WithdrawIconWhite';
import WithdrawList from '@/svg/WithdrawList';
import SettingIcon from '@/svg/SettingIcon';
import BankIconWhite from '@/svg/BankIconWhite';

export interface UserMenuItem {
    id: number;
    hasMenu: boolean;
    menuIcon: React.ElementType; 
    title: string;
    link: string;
    topborder?: boolean;
}

export const userMenuData: UserMenuItem[] = [
    {
        id: 1,
        hasMenu: true,
        menuIcon: StackIcon,
        title: 'Dashboard',
        link: '/dashboard'
    },
    {
        id: 2,
        hasMenu: true,
        menuIcon: DollarIconWhite,
        title: 'Add Deposit',
        link: '/add-deposit'
    },
    {
        id: 3,
        hasMenu: true,
        menuIcon: BankIconWhite,
        title: 'Deposit List',
        link: '/deposits-list'
    },
    {
        id: 4,
        hasMenu: true,
        menuIcon: ProfitIconList,
        title: 'Profit List',
        link: '/profit-list'
    },
    {
        id: 5,
        hasMenu: true,
        menuIcon: WithdrawIconWhite,
        title: 'Withdraw',
        link: '/add-withdraw'
    },
    {
        id: 6,
        hasMenu: true,
        menuIcon: WithdrawList,
        title: 'Withdraw List',
        link: '/withdraw-list'
    },
    {
        id: 7,
        hasMenu: true,
        topborder: true,
        menuIcon: SettingIcon,
        title: 'Settings',
        link: '/profile-settings'
    },
];

