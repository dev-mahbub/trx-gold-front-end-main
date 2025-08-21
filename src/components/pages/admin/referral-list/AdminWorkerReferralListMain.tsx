"use client";
import React, { useState } from "react";
import Pagination from "@/components/common/Pagination";
import { useAppSelector } from "@/redux/hooks";
import { currentLoginUserInfo } from "@/redux/slices/userInfoSlice";
import useGlobalContext from "@/hooks/use-context";
import { isCustomError } from "@/hooks/custom-error";
import ErrorMassageTwo from "@/components/forms/ErrorMassageTwo";
import { setLocaleString } from "@/lib/utils/localeString";
import { useWorkerReferralListQuery } from "@/redux/features/admin/adminApi";
import { TWorkerReferral } from "@/types/worker.interface";

const AdminWorkerReferralListMain = () => {
  const { sidebaClose } = useGlobalContext();
  const userInfo = useAppSelector(currentLoginUserInfo);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  const { currentData, isLoading, isError, error } = useWorkerReferralListQuery(
    {
      page: currentPage,
      limit,
    },
    {
      skip: !userInfo?._id,
    }
  );

  const hasData = currentData?.data?.data?.length > 0;
  const items = currentData?.data?.data || [];
  const totalItems = currentData?.data?.totalCount || 0;

  return (
    <div className={`rock-page-body ${sidebaClose ? "sidebar_close" : ""}`}>
      <div className="container-fluid default-page mt-10">
        <div className="row gy-24 gy-xs-16">
          <div className="container-fluid default-page">
            <div className="row gy-30">
              {isLoading ? (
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
                  <div className="rock-all-transactions-area">
                    <div className="rock-dashboard-card">
                      <div className="rock-dashboard-title-inner">
                        <h3 className="rock-dashboard-tile">
                          Referral List ({totalItems})
                        </h3>
                      </div>
                      {hasData ? (
                        <div className="rock-recent-transactions-table">
                          <div className="rock-custom-table">
                            <div className="contents">
                              <div className="site-table-list site-table-head">
                                <div className="site-table-col">User Name</div>
                                <div className="site-table-col">User Email</div>
                                <div className="site-table-col">
                                  Worker Name
                                </div>
                                <div className="site-table-col">
                                  Worker Email
                                </div>
                                <div className="site-table-col">
                                  Total Commission Earned
                                </div>
                              </div>
                              {isError
                                ? isCustomError(error) && (
                                    <ErrorMassageTwo
                                      massage={
                                        error?.data?.errorMessage ||
                                        error?.data?.message ||
                                        "Something went wrong"
                                      }
                                    />
                                  )
                                : items.map((item: TWorkerReferral) => (
                                    <div
                                      className="site-table-list"
                                      key={item.userId}
                                    >
                                      <div className="site-table-col">
                                        <div className="transactions-description">
                                          <div className="content">
                                            <h4 className="title sidecar-text">
                                              {item?.referralUser}
                                            </h4>
                                          </div>
                                        </div>
                                      </div>

                                      <div className="site-table-col">
                                        <span className="white-text">
                                          {item?.email}
                                        </span>
                                      </div>

                                      <div className="site-table-col">
                                        <span className="white-text">
                                          {item?.workerUser?.firstName}{" "}
                                          {item?.workerUser?.lastName}
                                        </span>
                                      </div>

                                      <div className="site-table-col">
                                        <span className="white-text">
                                          {item?.workerUser?.email}
                                        </span>
                                      </div>

                                      <div className="site-table-col">
                                        <span className="white-text">
                                          $
                                          {setLocaleString(
                                            item?.totalCommission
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
                          <p className="text-warning">
                            No Referral records found.
                          </p>
                        </div>
                      )}
                      <Pagination
                        totalItems={totalItems}
                        itemsPerPage={limit}
                        currentPage={currentPage}
                        onPageChange={setCurrentPage}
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
  );
};

export default AdminWorkerReferralListMain;
