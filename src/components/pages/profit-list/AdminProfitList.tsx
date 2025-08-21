import React, { useEffect, useState } from "react";
import Pagination from "@/components/common/Pagination";
import { useAppSelector } from "@/redux/hooks";
import { currentLoginUserInfo } from "@/redux/slices/userInfoSlice";
import { TProfit } from "@/types/profit.types";
import useGlobalContext from "@/hooks/use-context";
import { useUserProfitListQuery } from "@/redux/features/admin/adminApi";

const AdminProfitList = () => {
  const { sidebaClose } = useGlobalContext();
  const userInfo = useAppSelector(currentLoginUserInfo);
  const [pageLoading, setPageLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 50;

  // Fetch the paginated data using RTK Query; refetch automatically on page change
  const { currentData, isLoading, refetch } = useUserProfitListQuery(
    { page: currentPage, limit },
    { skip: !userInfo?._id }
  );

  useEffect(() => {
    if (userInfo?._id) {
      setPageLoading(true);
      refetch().finally(() => setPageLoading(false));
    }
  }, [currentPage, refetch, userInfo?._id]);

  // Check if there is data available
  const hasData = currentData?.data?.data?.length > 0;
  const items = currentData?.data?.data || [];
  const totalItems = currentData?.data?.totalCount || 0;

  return (
    <>
      <div className={`rock-page-body ${sidebaClose ? "sidebar_close" : ""}`}>
        <div className="container-fluid default-page mt-10">
          <div className="row gy-24 gy-xs-16">
            <div className="container-fluid default-page">
              <div className="row gy-30">
                {isLoading || pageLoading ? (
                  <div className="col-xl-12">
                    <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
                      <div className="spinner-border text-warning" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="col-xl-12">
                    <div className="rock-all-transactions-area">
                      <div className="rock-dashboard-card">
                        <div className="rock-dashboard-title-inner">
                          <h3 className="rock-dashboard-tile">Profit List</h3>
                        </div>
                        {hasData ? (
                          <div className="rock-recent-transactions-table">
                            <div className="rock-custom-table">
                              <div className="contents">
                                <div className="site-table-list site-table-head">
                                  <div className="site-table-col">Name</div>
                                  <div className="site-table-col">Email</div>
                                  <div className="site-table-col">Reference</div>
                                  <div className="site-table-col">Date</div>
                                  <div className="site-table-col">Profit</div>
                                  <div className="site-table-col">Worker Commission</div>
                                  <div className="site-table-col">Deposit Amount</div>
                                  <div className="site-table-col">Total Deposit With Profit</div>
                                </div>
                                <>
                                  {items?.map((item: TProfit) => (
                                    <div className="site-table-list" key={item._id}>
                                      <div className="site-table-col">
                                        <div className="transactions-description">
                                          <div className="content">
                                            <h4 className="title sidecar-text">{item?.name}</h4>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="site-table-col"><span className="white-text">{item?.email}</span></div>
                                      <div className="site-table-col"><span className="white-text">{item?.reference || `N/A`}</span></div>
                                      <div className="site-table-col"><span className="white-text">{item?.profitCratedDate}</span></div>
                                      <div className="site-table-col"><span className="sidecar-text">$ {item?.userProfitAmount}</span></div>
                                      <div className="site-table-col"><span className="sidecar-text">{`$${item?.workerCommisitionAmount}`}</span></div>
                                      <div className="site-table-col"><span className="white-text">{`$${item?.depositAmount}`}</span></div>
                                      <div className="site-table-col"><span className="white-text">{`$${item?.depositWithProfit}`}</span></div>
                                    </div>
                                  ))}
                                </>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="no-data-message d-flex justify-content-center text-danger">
                            <p className="text-warning">No profit found</p>
                          </div>
                        )}
                        {/* Pagination Component */}
                        <Pagination
                          totalItems={totalItems}
                          itemsPerPage={limit}
                          currentPage={currentPage}
                          onPageChange={(page) => {
                            setCurrentPage(page);
                            setPageLoading(true);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminProfitList;
