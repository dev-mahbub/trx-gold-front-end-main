
import React, { useEffect, useState } from 'react';
import Pagination from '@/components/common/Pagination';
import { useProfitListQuery } from '@/redux/features/common/commonApi';
import { useAppSelector } from '@/redux/hooks';
import { currentLoginUserInfo } from '@/redux/slices/userInfoSlice';
import { TProfit } from '@/types/profit.types';
import useGlobalContext from '@/hooks/use-context';
import ErrorMassageTwo from '@/components/forms/ErrorMassageTwo';
import { isCustomError } from '@/hooks/custom-error';

const WorkerProfitList = () => {
  const { sidebaClose } = useGlobalContext();
  const userInfo = useAppSelector(currentLoginUserInfo);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLoading, setPageLoading] = useState(false);
  const limit = 10;

  // Fetch the paginated data using RTK Query
  const { currentData, isLoading, isError, error, refetch } = useProfitListQuery(
    { id: userInfo?._id, page: currentPage, limit }, { skip: !userInfo?._id });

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
                        <h3 className="rock-dashboard-tile">Profit List</h3>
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
                              <p className="text-warning text-center">No found profit</p>
                            </div>
                          )}
                          {/* Data Table */}
                          {hasData && (
                            <div className="rock-recent-transactions-table">
                              <div className="rock-custom-table">
                                <div className="contents">
                                  <div className="site-table-list site-table-head">
                                    <div className="site-table-col">Name</div>
                                    <div className="site-table-col">Email</div>
                                    <div className="site-table-col">Reference</div>
                                    <div className="site-table-col">Date</div>
                                    <div className="site-table-col">Profit</div>
                                    <div className="site-table-col">Commisition</div>
                                    <div className="site-table-col">Deposit Amount</div>
                                    <div className="site-table-col">Total Amount</div>
                                  </div>
                                  {
                                    items?.map((item: TProfit) => (
                                      <div className="site-table-list" key={item._id}>
                                        <div className="site-table-col">
                                          <div className="transactions-description">
                                            <div className="content">
                                              <h4 className="title sidecar-text">{item?.name}</h4>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">{item?.email}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">{item?.reference}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">{item?.profitCratedDate}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="sidecar-text">{item?.userProfitAmount}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="sidecar-text">{item?.workerCommisitionAmount}</span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">{`$${item?.depositAmount}`}</span>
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

export default WorkerProfitList;
