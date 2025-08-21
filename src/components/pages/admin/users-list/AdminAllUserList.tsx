import AddWorkerModal from "@/components/common/Modal/AddWorkerModal";
import Pagination from "@/components/common/Pagination";
import { getStatusClass, getStatusLabel } from "@/lib/utils/statusHandling";
import { useUserListQuery } from "@/redux/features/admin/adminApi";
import { TUserData } from "@/types";
import React, { useEffect, useState } from "react";

const AdminAllUserList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;
  const { currentData, isLoading, refetch } = useUserListQuery({
    page: currentPage,
    limit,
  });
  const [userData, setUserData] = useState<TUserData | null>(null);
  // Custom loading state for page navigation
  const [pageLoading, setPageLoading] = useState(false);

  useEffect(() => {
    setPageLoading(true);
    refetch().finally(() => setPageLoading(false));
  }, [currentPage, refetch]);

  // Check if there is data available
  const hasData = currentData?.data?.data?.length > 0;
  // Get the items and total count from the API response
  const items = currentData?.data?.data || [];
  const totalItems = currentData?.data?.totalCount || 0;

  const handleAddWorker = (item: TUserData) => {
    setUserData(item);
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
                  <h3 className="rock-dashboard-tile">All Users</h3>
                </div>
                {hasData ? (
                  <div className="rock-recent-transactions-table">
                    <div className="rock-custom-table">
                      <div className="contents">
                        <div className="site-table-list site-table-head">
                          <div className="site-table-col">Name</div>
                          <div className="site-table-col">Email</div>
                          <div className="site-table-col">Join Date</div>
                          <div className="site-table-col">Account Status</div>
                          <div className="site-table-col">Phone</div>
                          <div className="site-table-col">Gender</div>
                          <div className="site-table-col">Reference</div>
                          <div className="site-table-col">Country</div>
                          <div className="site-table-col">Bkash Number</div>
                          <div className="site-table-col">Action</div>
                          <div className="site-table-col">Action</div>
                        </div>
                        {items?.map((item: TUserData) => (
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
                                {item?.joinDate}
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
                                {item?.phone ? item?.phone : "N/A"}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.gender ? item?.gender : "N/A"}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.reference ? item?.reference : "N/A"}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.country ? item?.country : "N/A"}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.bkashNumber ? item?.bkashNumber : "N/A"}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.accountStatus === "active" ? (
                                  <>
                                    {" "}
                                    <button
                                      className="site-btn gradient-btn"
                                      type="button"
                                      data-bs-toggle="modal"
                                      data-bs-target="#staticBackdrop"
                                      onClick={() => handleAddWorker(item)}
                                    >
                                      Make Worker
                                    </button>
                                  </>
                                ) : (
                                  <>No Action</>
                                )}
                              </span>
                            </div>
                            <div className="site-table-col">
                              <span className="white-text">
                                {item?.accountStatus === "active" ? (
                                  <>
                                    <button
                                      onClick={() => handleAddWorker(item)}
                                      className="site-btn outline-opcity-btn"
                                    >
                                      deactivate
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    <button className="site-btn outline-opcity-btn">
                                      Reject
                                    </button>
                                  </>
                                )}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="no-data-message d-flex justify-content-center text-danger">
                    <p className="text-warning">User no found</p>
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
      <AddWorkerModal userData={userData} refetch={refetch} />
    </>
  );
};

export default AdminAllUserList;
