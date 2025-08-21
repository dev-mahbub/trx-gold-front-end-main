
"use client"
import React, { useEffect, useState } from 'react';
import Pagination from '@/components/common/Pagination';
import { useSingleUserDepositQuery } from '@/redux/features/common/commonApi';
import { useAppSelector } from '@/redux/hooks';
import { currentLoginUserInfo } from '@/redux/slices/userInfoSlice';
import { TDeposit } from '@/types/depositList.types';
import { getStatusClass, getStatusLabel } from '@/lib/utils/statusHandling';
import useGlobalContext from '@/hooks/use-context';
import { isCustomError } from '@/hooks/custom-error';
import ErrorMassageTwo from '@/components/forms/ErrorMassageTwo';
import Link from 'next/link';

const WorkerDepositListMain = () => {
  const { sidebaClose } = useGlobalContext();
  const userInfo = useAppSelector(currentLoginUserInfo);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLoading, setPageLoading] = useState(false);
  const limit = 10;

  // Fetch the paginated data using RTK Query
  const { currentData, isLoading, isError, error, refetch } = useSingleUserDepositQuery(
    {
      id: userInfo?._id,
      page: currentPage,
      limit,
    },
    {
      skip: !userInfo?._id,
    }
  );
  // Check if there is data available
  const hasData = currentData?.data?.data?.length > 0;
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
      <div className={`rock-page-body ${sidebaClose ? 'sidebar_close' : ''}`}>
        {/* <!-- Container-fluid starts--> */}
        <div className="container-fluid default-page mt-10">
          <div className="row gy-24 gy-xs-16">
            <div className="container-fluid default-page">
              <div className="row gy-30">
                <div className="col-xl-12">
                  <div className="rock-all-transactions-area">
                    <div className="rock-dashboard-card">
                      <div className="rock-dashboard-title-inner">
                        <h3 className="rock-dashboard-tile">Deposit List</h3>
                        <Link className="site-btn gradient-btn button-md radius-12" href="/add-deposit">Add Deposit</Link>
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
                              <p className="text-warning text-center">No found deposit</p>
                            </div>
                          )}
                          {/* Data Table */}
                          {hasData && (
                            <div className="rock-recent-transactions-table">
                              <div className="rock-custom-table">
                                <div className="contents">
                                  <div className="site-table-list site-table-head">
                                    <div className="site-table-col">Name</div>
                                    <div className="site-table-col">Deposit Amount</div>
                                    <div className="site-table-col">Start Date</div>
                                    <div className="site-table-col">End Date</div>
                                    <div className="site-table-col">Duration</div>
                                    <div className="site-table-col">Reference</div>
                                    <div className="site-table-col">Profit Percent</div>
                                    <div className="site-table-col">Monthly Profit Percent</div>
                                    <div className="site-table-col">Last Profit Distribution</div>
                                    <div className="site-table-col">Remaining Profit Amount</div>
                                    <div className="site-table-col">Status</div>
                                    <div className="site-table-col">Total Amount</div>
                                  </div>
                                  {/* Table Rows */}
                                  {
                                    items?.map((item: TDeposit) => (
                                      <div className="site-table-list" key={item._id}>
                                        <div className="site-table-col">
                                          <div className="transactions-description">
                                            <div className="content">
                                              <h4 className="title sidecar-text">{item?.name}</h4>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">{`$${item?.depositAmount}`}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="sidecar-text">{item?.depositStartDate}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="sidecar-text">{item?.depositEndDate}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">{item?.dipositDuration}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">{item?.reference == "" ? "No Reference" : ""}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">{item?.profitPercent}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">{item?.monthlyProfitPercent}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">{item?.lastProfitDistribution}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">{item?.remainingProfitAmount}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <div className="site-table-col">
                                            <span className={`rock-badge ${getStatusClass(item?.activeStatus)}`}>
                                              {getStatusLabel(item?.activeStatus)}
                                            </span>
                                          </div>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">{`$${item?.totalAmount}`}</span>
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
        {/* <!-- Container-fluid Ends--> */}
      </div>

    </>
  );
};

export default WorkerDepositListMain;

