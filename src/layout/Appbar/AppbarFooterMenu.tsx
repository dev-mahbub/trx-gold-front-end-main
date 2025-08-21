import React from 'react';
import UserAppbar from './UserAppbar';
import { useRoleBaseComponentRender } from '@/lib/utils/useRoleComponent';
import WorkerAppbar from './WorkerAppbar';
import AdminAppbar from './AdminAppbar';

const AppbarFooterMenu = () => {
    const roleComponentMap = {
        admin: <AdminAppbar />,
        worker: <WorkerAppbar />,
        user: <UserAppbar />,
    };
    const { renderComponent } = useRoleBaseComponentRender(roleComponentMap);

    return (
        <>
            {/* <!-- Show in 575px in Mobile Screen Start --> */}
            <div className="rock-mobile-screen-show">
                {renderComponent()}
            </div>
            {/* <!-- Show in 575px in Mobile Screen End --> */}
        </>
    );
};

export default AppbarFooterMenu;