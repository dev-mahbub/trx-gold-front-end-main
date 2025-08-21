import Pagination from "@/components/common/Pagination";
import { getStatusClass, getStatusLabel } from "@/lib/utils/statusHandling";
import {
  useAcceptOrRejectWithdrawRequestMutation,
  useWithdrawListQuery,
} from "@/redux/features/admin/adminApi";
import { TWithdraw } from "@/types/withdraw.types";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
const AdminAllWithdrawList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLoading, setPageLoading] = useState(false);
  const limit = 10;
  const { currentData, isLoading, refetch } = useWithdrawListQuery({
    page: currentPage,
    limit,
  });
  const [actionWithWithdrawRequest] =
    useAcceptOrRejectWithdrawRequestMutation();

  useEffect(() => {
    setPageLoading(true);
    refetch().finally(() => setPageLoading(false));
  }, [currentPage, refetch]);
  // Check if there is data available
  const hasData = currentData?.data?.data?.length > 0;
  // Get the items and total count from the API response
  const items = currentData?.data?.data || [];
  const totalItems = currentData?.data?.totalCount || 0;

  const handleWithdrawApprovedStatus = async (
    data: TWithdraw,
    status: string
  ) => {
    try {
      const sendData = {
        withdrawId: data?._id,
        approvalStatus: status,
      };
      const res = await actionWithWithdrawRequest(sendData);
      if ("error" in res) {
      } else {
        const toastId = toast.loading("Loading...");
        toast.success(res?.data?.message, { id: toastId, duration: 2000 });
        refetch();
      }
    } catch (e) {}
  };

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
          {/* <!-- Show desktop-screen content --> */}
          <div className="rock-desktop-screen-show">
            <div className="rock-recent-transactions-area">
              <div className="rock-dashboard-card">
                <div className="rock-dashboard-title-inner">
                  <h3 className="rock-dashboard-tile">All Withdraw Request</h3>
                </div>
                {hasData ? (
                  <div className="rock-recent-transactions-table">
                    <div className="rock-custom-table">
                      <div className="contents">
                        <div className="site-table-list site-table-head">
                          <div className="site-table-col">Name</div>

                          <div className="site-table-col">Email</div>

                          <div className="site-table-col">Withdraw Date</div>
                          <div className="site-table-col">Approval Status</div>
                          <div className="site-table-col">
                            Withdrawal Amount
                          </div>
                          <div className="site-table-col">Action</div>
                          <div className="site-table-col">Action</div>
                        </div>
                        {items?.map((item: TWithdraw) => (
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
                              <span className="sidecar-text">
                                {item?.email}
                              </span>
                            </div>

                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.withdrawDate}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span
                                className={`rock-badge ${getStatusClass(
                                  item?.approvalStatus
                                )}`}
                              >
                                {getStatusLabel(item?.approvalStatus)}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.withdrawalAmount}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.approvalStatus === "approved" ? (
                                  "Done"
                                ) : item?.approvalStatus === "pending" ? (
                                  <button
                                    onClick={() =>
                                      handleWithdrawApprovedStatus(
                                        item,
                                        "approved"
                                      )
                                    }
                                    className="site-btn gradient-btn"
                                  >
                                    Accept
                                  </button>
                                ) : item?.approvalStatus === "rejected" ? (
                                  "Done"
                                ) : null}
                              </span>
                            </div>

                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.approvalStatus === "approved" ? (
                                  "Done"
                                ) : item?.approvalStatus === "pending" ? (
                                  <button
                                    onClick={() =>
                                      handleWithdrawApprovedStatus(
                                        item,
                                        "rejected"
                                      )
                                    }
                                    className="site-btn outline-opcity-btn"
                                  >
                                    Reject
                                  </button>
                                ) : item?.approvalStatus === "rejected" ? (
                                  "Done"
                                ) : null}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="no-data-message d-flex justify-content-center text-danger">
                    <p className="text-warning">
                      No withdraw found at this time.
                    </p>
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

export default AdminAllWithdrawList;
