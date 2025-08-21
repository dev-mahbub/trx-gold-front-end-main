import Pagination from "@/components/common/Pagination";
import { setLocaleString } from "@/lib/utils/localeString";
import { useWorkersSalaryListQuery } from "@/redux/features/admin/adminApi";
import { TSalary } from "@/types";
import React, { useEffect, useState } from "react";

const AdminAllWorkerSalaryList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLoading, setPageLoading] = useState(false);
  const limit = 10;
  const { currentData, isLoading, refetch } = useWorkersSalaryListQuery({
    page: currentPage,
    limit,
  });

  useEffect(() => {
    setPageLoading(true);
    refetch().finally(() => setPageLoading(false));
  }, [currentPage, refetch]);

  // Check if there is data available
  const hasData = currentData?.data?.data?.length > 0;
  // Show only 10 transactions by default
  const items = currentData?.data?.data || [];
  const totalItems = currentData?.data?.totalCount || 0;
  return (
    <>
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
        <div className="col-xl-12">
          <div className="rock-desktop-screen-show">
            <div className="rock-recent-transactions-area">
              <div className="rock-dashboard-card">
                <div className="rock-dashboard-title-inner">
                  <h3 className="rock-dashboard-tile">All Salary History</h3>
                </div>
                {hasData ? (
                  <div className="rock-recent-transactions-table">
                    <div className="rock-custom-table">
                      <div className="contents">
                        <div className="site-table-list site-table-head">
                          <div className="site-table-col">Name</div>
                          <div className="site-table-col">Email</div>
                          <div className="site-table-col">Salary Date</div>
                          <div className="site-table-col">Salary Amount</div>
                        </div>
                        {items.map((item: TSalary) => (
                          <div className="site-table-list" key={item._id}>
                            <div className="site-table-col">
                              <div className="transactions-description">
                                <div className="content">
                                  <h4 className="title sidecar-text">
                                    {item?.name}
                                  </h4>
                                </div>
                              </div>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">{item?.email}</span>
                            </div>
                            <div className="site-table-col">
                              <span className="sidecar-text">
                                {item?.salaryDate}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                $
                                {setLocaleString(item?.salaryAmount.toString())}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="no-data-message d-flex justify-content-center text-danger">
                    <p className="text-warning">No salary records found.</p>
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
        </div>
      )}
    </>
  );
};

export default AdminAllWorkerSalaryList;
