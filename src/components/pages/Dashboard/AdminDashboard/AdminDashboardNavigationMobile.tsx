"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { adminMenuData, AdminMenuItem } from "@/data/admin-menu-data";

const AdminDashboardNavigationMobile = () => {
  const [loadedData, setLoadedData] = useState<AdminMenuItem[]>([]);
  const [loadNavigation, setLoadNavigation] = useState(false);

  useEffect(() => {
    if (!loadNavigation) {
      const limitData = adminMenuData.slice(0, 6);
      setLoadedData(limitData);
    } else {
      setLoadedData(adminMenuData);
    }
  }, [loadNavigation]);

  //handle container nav
  const handleLoadNavigation = () => {
    setLoadNavigation(!loadNavigation);
  };

  return (
    <>
      <div className="col-xl-12">
        <div className="rock-mobile-screen-show">
          <div className="rock-all-navigation-mobile">
            <h6 className="rock-mobile-title">All Navigations</h6>
            <div className="all-navigation-inner">
              <div className="all-navigation-grid">
                {loadedData.map((item) => (
                  <div key={item.id} className="single-navigation-item">
                    <Link href={item.link}>
                      <span className="icon">
                        {React.createElement(item.menuIcon)}
                      </span>
                      <span className="title">{item.title}</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <div className="d-flex justify-content-center mt-15">
              <button
                className="rock-moreless-button site-btn gradient-btn"
                onClick={handleLoadNavigation}
              >
                {loadNavigation ? "Show Less" : "Show All"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboardNavigationMobile;
