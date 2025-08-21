
import {
  useAcceptOrRejectDepositRequestMutation,
  usePendingDepositQuery,
} from "@/redux/features/admin/adminApi";
import { TAdminDeposit } from "@/types/depositList.types";
import React from "react";
import { toast } from "sonner";

const AdminPendingDepositList = () => {
  const {
    currentData,
    isLoading,
    refetch,
  } = usePendingDepositQuery({
    status: "pending",
  });

  const [actionWithDepositRequest, { isLoading: actionLoading }] =
    useAcceptOrRejectDepositRequestMutation();

  // Check if there is data available
  const hasData = currentData?.data?.data?.length > 0;
  const items = currentData?.data?.data || [];
  const totalItems = currentData?.data?.data?.length || 0;

  //handle approve
  const handleDepositApprovedStatus = async (
    data: TAdminDeposit,
    status: string
  ) => {
    try {
      const sendData = {
        depositId: data?._id,
        activeStatus: status,
      };
      const res = await actionWithDepositRequest(sendData);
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
      {actionLoading || isLoading? (
        <>
          <div className="col-xl-12">
          <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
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
                  <h3 className="rock-dashboard-tile">
                    Recent Deposit Request ({totalItems})
                  </h3>
                </div>
                {hasData ? (
                  <div className="rock-recent-transactions-table">
                    <div className="rock-custom-table">
                      <div className="contents">
                        <div className="site-table-list site-table-head">
                          <div className="site-table-col">Name</div>
                          <div className="site-table-col">Email</div>
                          <div className="site-table-col">Deposit Date</div>
                          <div className="site-table-col">Deposit Amount</div>
                          <div className="site-table-col">Action</div>
                          <div className="site-table-col">Action</div>
                        </div>
                        {items?.map((item: TAdminDeposit) => (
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
                                {item?.depositStartDate}
                              </span>
                            </div>

                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.depositAmount}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                <button
                                  onClick={() =>
                                    handleDepositApprovedStatus(item, "active")
                                  }
                                  className="site-btn gradient-btn"
                                >
                                  Accept
                                </button>
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                <button
                                  onClick={() =>
                                    handleDepositApprovedStatus(
                                      item,
                                      "rejected"
                                    )
                                  }
                                  className="site-btn outline-opcity-btn"
                                >
                                  Reject
                                </button>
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
                      No Deposit Request at this time.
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

export default AdminPendingDepositList;
