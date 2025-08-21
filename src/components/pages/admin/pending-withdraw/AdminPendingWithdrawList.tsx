import { getStatusClass, getStatusLabel } from "@/lib/utils/statusHandling";
import {
  useAcceptOrRejectWithdrawRequestMutation,
  usePendingWithdrawQuery,
} from "@/redux/features/admin/adminApi";
import { useAppSelector } from "@/redux/hooks";
import { currentLoginUserInfo } from "@/redux/slices/userInfoSlice";
import { TWithdraw } from "@/types/withdraw.types";
import React from "react";
import { toast } from "sonner";
const AdminPendingWithdrawList = () => {
  const { currentData, isLoading, isError, refetch } = usePendingWithdrawQuery({
    status: "pending",
  });

  const [actionWithWithdrawRequest, { isLoading: actionLoading }] =
    useAcceptOrRejectWithdrawRequestMutation();

  // Check if there is data available
  const hasData = currentData?.data?.data?.length > 0;
  // Show only 5 transactions by default
  const displayedTransactions = currentData?.data?.data;
  // Handle error state for the query
  if (isError) {
    return <p>Error loading dashboard summary. Please try again later.</p>;
  }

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
      {actionLoading || isLoading ? (
        <>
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
        </>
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
                        {displayedTransactions?.map((item: TWithdraw) => (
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
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AdminPendingWithdrawList;
