import ActiveCommissionModal from "@/components/common/Modal/ActiveCommissionModal";
import AddSalaryModal from "@/components/common/Modal/AddSalaryModal";
import UpdateWorkerModal from "@/components/common/Modal/UpdateWorkerModal";
import Pagination from "@/components/common/Pagination";
import { getStatusClass, getStatusLabel } from "@/lib/utils/statusHandling";
import { useWorkerListQuery } from "@/redux/features/admin/adminApi";
import { TWorkerData } from "@/types/worker.interface";
import React, { useEffect, useState } from "react";


const AdminAllWorkerList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;
  const { currentData, isLoading, refetch } = useWorkerListQuery({
    page: currentPage,
    limit,
  });
  const [workerData, setWorkerData] = useState<TWorkerData | null>(null);
  // Custom loading state for page navigation
  const [pageLoading, setPageLoading] = useState(false);

  useEffect(() => {
    setPageLoading(true);
    refetch().finally(() => setPageLoading(false));
  }, [currentPage, refetch]);

  // Check if there is data available
  const hasData = currentData?.data?.data?.length > 0;
  const items = currentData?.data?.data || [];
  const totalItems = currentData?.data?.totalCount || 0;

  const handleWokerSalary = (data: TWorkerData) => {
    setWorkerData(data);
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
          <div className="rock-desktop-screen-show">
            <div className="rock-recent-transactions-area">
              <div className="rock-dashboard-card">
                <div className="rock-dashboard-title-inner">
                  <h3 className="rock-dashboard-tile">All Worker</h3>
                </div>
                {hasData ? (
                  <div className="rock-recent-transactions-table">
                    <div className="rock-custom-table">
                      <div className="contents">
                        <div className="site-table-list site-table-head">
                          <div className="site-table-col">Name</div>
                          <div className="site-table-col">Email</div>
                          <div className="site-table-col">Commistion</div>
                          <div className="site-table-col">Account Status</div>
                          <div className="site-table-col">
                            {" "}
                            Commision Percent
                          </div>
                          <div className="site-table-col">InviteID</div>
                          <div className="site-table-col">Worker Level</div>
                          <div className="site-table-col">Referral Deposit</div>
                          <div className="site-table-col">Referral User</div>

                          <div className="site-table-col">
                            Referral Deposit Amount{" "}
                          </div>
                          <div className="site-table-col">Action</div>
                          <div className="site-table-col">Action</div>
                        </div>
                        {items?.map((item: TWorkerData) => (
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
                                {item?.commistionActive == true
                                  ? "Active"
                                  : "Inactive"}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span
                                className={`rock-badge ${getStatusClass(
                                  item?.accountStatus
                                )}`}
                              >
                                {getStatusLabel(item?.accountStatus)}
                              </span>
                            </div>

                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.commisionPercent
                                  ? `${item?.commisionPercent} %`
                                  : "N/A"}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.inviteId ? item?.inviteId : "N/A"}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.workerLevel ? item?.workerLevel : "N/A"}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.referalUserDeposit
                                  ? item?.referalUserDeposit
                                  : "N/A"}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.refferalUser
                                  ? item?.refferalUser > 1
                                    ? `${item?.refferalUser} Users`
                                    : `${item?.refferalUser} User`
                                  : "N/A"}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.totalDepositAmount
                                  ? item?.totalDepositAmount
                                  : "N/A"}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {/* when this button will click then a modal will be open of make the user worker */}
                                <button
                                  className="site-btn gradient-btn"
                                  type="button"
                                  data-bs-toggle="modal"
                                  data-bs-target="#salaryModal"
                                  onClick={() => handleWokerSalary(item)}
                                >
                                  Add Salary
                                </button>
                              </span>
                            </div>

                            <div className="site-table-col">
                              <span className="white-text">
                                {/* when this button will click then a modal will be open of make the user worker */}
                                <button
                                  className="site-btn gradient-btn"
                                  type="button"
                                  data-bs-toggle="modal"
                                  data-bs-target="#exampleModal4"
                                  onClick={() => handleWokerSalary(item)}
                                >
                                  Update Worker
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
                      No found worker.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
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

      <AddSalaryModal workerData={workerData} />
      <ActiveCommissionModal workerData={workerData} refetch={refetch} />
      <UpdateWorkerModal workerData={workerData} refetch={refetch} />
    </>
  );
};

export default AdminAllWorkerList;
