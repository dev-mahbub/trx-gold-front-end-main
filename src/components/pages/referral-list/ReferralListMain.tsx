"use client";
import React, { useEffect, useState } from "react";
import Pagination from "@/components/common/Pagination";
import { useAppSelector } from "@/redux/hooks";
import { currentLoginUserInfo } from "@/redux/slices/userInfoSlice";
import useGlobalContext from "@/hooks/use-context";
import { useReferralListQuery } from "@/redux/features/worker/workerApi";
import { setLocaleString } from "@/lib/utils/localeString";
import ErrorMassageTwo from "@/components/forms/ErrorMassageTwo";
import { isCustomError } from "@/hooks/custom-error";

const ReferralListMain = () => {
  const { sidebaClose } = useGlobalContext();
  const userInfo = useAppSelector(currentLoginUserInfo);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLoading, setPageLoading] = useState(false);
  const limit = 10;

  const { currentData, isLoading, refetch, isError, error } = useReferralListQuery(
    { id: userInfo?._id, page: currentPage, limit },
    { skip: !userInfo?._id }
  );

  useEffect(() => {
    if (!isLoading && refetch && userInfo?._id) {
      setPageLoading(true);
      refetch().finally(() => setPageLoading(false));
    }
  }, [currentPage, refetch, isLoading, userInfo]);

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
      <div className={`rock-page-body ${sidebaClose ? "sidebar_close" : ""}`}>
        <div className="container-fluid default-page mt-10">
          <div className="row gy-24 gy-xs-16">
            <div className="container-fluid default-page">
              <div className="row gy-30">
                <div className="col-xl-12">
                  <div className="rock-all-transactions-area">
                    <div className="rock-dashboard-card">
                      <div className="rock-dashboard-title-inner">
                        <h3 className="rock-dashboard-tile">Referral List</h3>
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
                            <ErrorMassageTwo
                              massage={error.data.errorMessage || error.data.message || "Something went wrong"}
                            />
                          )}
                          {/* No data message */}
                          {!hasData && !isError && (
                            <div className="no-data-message d-flex justify-content-center text-danger">
                              <p className="text-warning text-center">No Referral records found.</p>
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
                                    <div className="site-table-col">
                                      Referral User
                                    </div>
                                    <div className="site-table-col">
                                      Total Commision
                                    </div>
                                  </div>
                                  {
                                    items.map((item: any) => (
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
                                          <span className="sidecar-text">
                                            {item?.referralUser}
                                          </span>
                                        </div>
                                        <div className="site-table-col">
                                          <span className="white-text">
                                            ${setLocaleString(item?.totalCommision)}
                                          </span>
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
      </div>
    </>
  );
};

export default ReferralListMain;
