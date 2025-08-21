import { getStatusClass, getStatusLabel } from '@/lib/utils/statusHandling';
import { useSingleUserWithdrawQuery } from '@/redux/features/common/commonApi';
import { useAppSelector } from '@/redux/hooks';
import { currentLoginUserInfo } from '@/redux/slices/userInfoSlice';
import { TWithdraw } from '@/types/withdraw.types';
import React, { useState } from 'react';

const DashboardWithdrawList = () => {
    const [viewAll, setViewAll] = useState(false);
    const userInfo = useAppSelector(currentLoginUserInfo);
    const { currentData, isLoading, isError } = useSingleUserWithdrawQuery(userInfo?._id, {
        skip: !userInfo?._id,
    })
    // Check if there is data available
    const hasData = currentData?.data?.data?.length > 0;
    // Show only 5 transactions by default
    const displayedTransactions = viewAll ? currentData?.data?.data : currentData?.data?.data?.slice(0, 5);

    if (!userInfo) {
        return (
            <p>Loading user information. Please wait...</p>
        );
    }

    // Handle loading state for the query
    if (isLoading) {
        return (
            <p>Loading dashboard summary. Hang tight!</p>
        );
    }

    // Handle error state for the query
    if (isError) {
        return (
            <p>Error loading dashboard summary. Please try again later.</p>
        );
    }

    return (
        <>
            <div className="col-xl-12">
                {/* <!-- Show desktop-screen content --> */}
                <div className="rock-desktop-screen-show">
                    <div className="rock-recent-transactions-area">
                        <div className="rock-dashboard-card">
                            <div className="rock-dashboard-title-inner">
                                <h3 className="rock-dashboard-tile">Recent Withdraw</h3>
                                {hasData && (
                                    <button
                                        className="rock-dashboard-tile"
                                        onClick={() => setViewAll(!viewAll)}
                                    >
                                        {viewAll ? 'Show Less' : 'View All'}
                                    </button>
                                )}
                            </div>
                            {hasData ? (
                                <div className="rock-recent-transactions-table">
                                    <div className="rock-custom-table">
                                        <div className="contents">
                                            <div className="site-table-list site-table-head">
                                                <div className="site-table-col">Name</div>
                                                <div className="site-table-col">Account Number</div>
                                                <div className="site-table-col">Email</div>
                                                <div className="site-table-col">Payment Method</div>
                                                <div className="site-table-col">Withdraw Date</div>
                                                <div className="site-table-col">Approval Status</div>
                                                <div className="site-table-col">Withdrawal Amount</div>

                                            </div>
                                            {
                                                displayedTransactions?.map((item: TWithdraw) => (
                                                    <div className="site-table-list" key={item._id}>
                                                        <div className="site-table-col">
                                                            <div className="transactions-description">
                                                                <div className="content">
                                                                    <h4 className="title sidecar-text">{item?.name}</h4>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="site-table-col">
                                                            <span className="white-text">{item?.accountNumber}</span>
                                                        </div>
                                                        <div className="site-table-col">
                                                            <span className="sidecar-text">{item?.email}</span>
                                                        </div>
                                                        <div className="site-table-col">
                                                            <span className="success-text">{item?.paymentMethod}</span>
                                                        </div>
                                                        <div className="site-table-col">
                                                            <span className="white-text">{item?.withdrawDate}</span>
                                                        </div>
                                                        <div className="site-table-col">
                                                            <span className={`rock-badge ${getStatusClass(item?.approvalStatus)}`}>
                                                                {getStatusLabel(item?.approvalStatus)}
                                                            </span>
                                                        </div>
                                                        <div className="site-table-col">
                                                            <span className="white-text">{item?.withdrawalAmount}</span>
                                                        </div>
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="no-data-message d-flex justify-content-center text-danger">
                                    <p className='text-warning'>No withdraw found at this time.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                {/* <!-- Show mobile-screen content --> */}
                {/* <div className="rock-mobile-screen-show">
                    <div className="rock-mobile-common-table">
                        <h6 className="rock-mobile-title mb-15">Recent Transactions</h6>

                        {
                            currentData?.data?.map((item:any) => (
                                <div className="rock-mobile-table-card" key={item._id}>
                                    <div className="transactions-description">
                                        <div className="iocn">
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path opacity="0.4" d="M20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10Z" fill="#FFD6FF" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M10 3.75C10.4142 3.75 10.75 4.08579 10.75 4.5V5.35352C11.9043 5.67998 12.75 6.74122 12.75 8C12.75 8.41421 12.4142 8.75 12 8.75C11.5858 8.75 11.25 8.41421 11.25 8C11.25 7.30964 10.6904 6.75 10 6.75C9.30964 6.75 8.75 7.30964 8.75 8C8.75 8.69036 9.30964 9.25 10 9.25C11.5188 9.25 12.75 10.4812 12.75 12C12.75 13.2588 11.9043 14.32 10.75 14.6465V15.5C10.75 15.9142 10.4142 16.25 10 16.25C9.58579 16.25 9.25 15.9142 9.25 15.5V14.6465C8.09575 14.32 7.25 13.2588 7.25 12C7.25 11.5858 7.58579 11.25 8 11.25C8.41421 11.25 8.75 11.5858 8.75 12C8.75 12.6904 9.30964 13.25 10 13.25C10.6904 13.25 11.25 12.6904 11.25 12C11.25 11.3096 10.6904 10.75 10 10.75C8.48122 10.75 7.25 9.51878 7.25 8C7.25 6.74122 8.09575 5.67998 9.25 5.35352V4.5C9.25 4.08579 9.58579 3.75 10 3.75Z" fill="#FFD6FF" />
                                            </svg>
                                        </div>
                                        <div className="content">
                                            <h4 className="title pinkDiamond-text">Starter Plan Invested</h4>
                                            <p className="description">May 20 2024 03:27</p>
                                        </div>
                                    </div>
                                    <div className="transactions-short-content">
                                        <span className="danger-text d-block">
                                            -100 USD <svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path fillRule="evenodd" clipRule="evenodd" d="M3.55545 11.4419C3.79953 11.686 4.19526 11.686 4.43934 11.4419L7.77267 8.10861C8.01675 7.86453 8.01675 7.4688 7.77267 7.22472C7.52859 6.98065 7.13286 6.98065 6.88879 7.22472L4.6224 9.49112V1C4.6224 0.654822 4.34257 0.375 3.9974 0.375C3.65222 0.375 3.3724 0.654822 3.3724 1V9.49112L1.106 7.22472C0.861927 6.98065 0.466198 6.98065 0.222121 7.22472C-0.0219569 7.4688 -0.0219569 7.86453 0.222121 8.10861L3.55545 11.4419Z" fill="#FF3E3E"></path>
                                            </svg>
                                        </span>
                                        <span className="white-text d-block">
                                            -0 USD fee
                                        </span>
                                        <span className="white-text d-block">
                                            System
                                        </span>
                                    </div>
                                    <div className="transaction-id">
                                        <span className="white-text d-block">
                                            TRXHY9TY6IC15
                                        </span>
                                    </div>
                                    <div className="transactions-badge">
                                        <span className="rock-badge success">Success</span>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div> */}
            </div>
        </>
    );
};

export default DashboardWithdrawList;