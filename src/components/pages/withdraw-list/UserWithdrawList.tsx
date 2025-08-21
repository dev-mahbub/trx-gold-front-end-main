
import Pagination from '@/components/common/Pagination';
import ErrorMassageTwo from '@/components/forms/ErrorMassageTwo';
import { isCustomError } from '@/hooks/custom-error';
import { getStatusClass, getStatusLabel } from '@/lib/utils/statusHandling';
import { useSingleUserWithdrawQuery } from '@/redux/features/common/commonApi';
import { useAppSelector } from '@/redux/hooks';
import { currentLoginUserInfo } from '@/redux/slices/userInfoSlice';
import { TWithdraw } from '@/types/withdraw.types';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

const UserWithdrawList = () => {
  const userInfo = useAppSelector(currentLoginUserInfo);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLoading, setPageLoading] = useState(false);
  const limit = 10;
  const { currentData, isLoading, isError, error, refetch } = useSingleUserWithdrawQuery(userInfo?._id, {
    skip: !userInfo?._id,
  })
  // Check if there is data available
  const hasData = currentData?.data?.data?.length > 0;

  // Get the items and total count from the API response
  const items = currentData?.data?.data || [];
  const totalItems = currentData?.data?.totalCount || 0;


  //Click the pagination button show the the loading 
  useEffect(() => {
    if (userInfo?._id) {
      setPageLoading(true);
      refetch().finally(() => setPageLoading(false));
    }
  }, [currentPage, refetch, userInfo?._id]);

  return (
    <>
      {/* sidebar wrapper end */}
      <div className={`rock-page-body `}>
        {/* <!-- Container-fluid starts--> */}
        <div className="container-fluid default-page mt-10">
          <div className="row gy-24 gy-xs-16">
            <div className="container-fluid default-page">
              <div className="row gy-30"></div>
              <div className="col-xl-12">
                {/* <!-- Show desktop-screen content --> */}
                <div className="rock-desktop-screen-show">
                  <div className="rock-recent-transactions-area">
                    <div className="rock-dashboard-card">
                      <div className="rock-dashboard-title-inner">
                        <h3 className="rock-dashboard-tile">Withdraw List</h3>
                        <Link className="site-btn gradient-btn button-md radius-12" href="/add-withdraw">Withdraw</Link>
                      </div>
                      {/* Loader */}
                      {isLoading || pageLoading ? (
                        <div className="col-xl-12">
                          <div
                            className="d-flex justify-content-center align-items-center"
                            style={{ height: "100vh" }}
                          >
                            <div className="spinner-border text-warning" role="status">
                              <span className="visually-hidden">Loading...</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <>
                          {/* Error Message */}
                          {isError && isCustomError(error) && (
                            <ErrorMassageTwo massage={error.data.errorMessage || error.data.message || "An error occurred"} />
                          )}
                          {/* No data message */}
                          {!hasData && !isError && (
                            <div className="no-data-message d-flex justify-content-center text-danger">
                              <p className="text-warning">No Withdraw found at this time.</p>
                            </div>
                          )}
                          {/* Data Table */}
                          {hasData && (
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
                                      items?.map((item: TWithdraw) => (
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
                                            <span className="success-text">{item?.paymentMethod ? item?.paymentMethod:"N/A"}</span>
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
                                            <span className="white-text">{`$${item?.withdrawalAmount}`}</span>
                                          </div>
                                        </div>
                                      ))
                                    }
                                  </div>
                                </div>
                              </div>
                          )}
                        </>
                      )}
                      {/* Pagination Component */}
                      {hasData && (
                        <Pagination
                          totalItems={totalItems}
                          itemsPerPage={limit}
                          currentPage={currentPage}
                          onPageChange={(page) => {
                            setCurrentPage(page);
                            setPageLoading(true);
                          }}
                        />
                      )}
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

export default UserWithdrawList;