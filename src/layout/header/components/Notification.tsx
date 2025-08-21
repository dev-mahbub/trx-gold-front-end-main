import useGlobalContext from "@/hooks/use-context";
import { useNotificationListQuery } from "@/redux/features/common/commonApi";
import { useAppSelector } from "@/redux/hooks";
import { currentLoginUserInfo } from "@/redux/slices/userInfoSlice";
import NotificationIcon from "@/svg/NotificationIcon";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

interface TNotification {
  createdAt: string;
  subject: string;
}

const Notification = () => {
  const { notificationCount, setNotificationCount } = useGlobalContext();
  const userInfo = useAppSelector(currentLoginUserInfo);

  // Control when to fetch notifications
  const [fetchNotifications, setFetchNotifications] = useState(false);

  // Fetch the notification data using RTK Query only when fetchNotifications is true
  const { currentData } = useNotificationListQuery(
    { id: userInfo?._id },
    { skip: !userInfo?._id || !fetchNotifications }
  );
  const [showNotification, setShowNotification] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  const handleNotification = () => {
    // Trigger data fetch and toggle the dropdown visibility
    setFetchNotifications(true);
    setShowNotification(!showNotification);
    setNotificationCount(0); // Reset the notification count
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      notificationRef.current &&
      !notificationRef.current.contains(event.target as Node)
    ) {
      setShowNotification(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Check if there is data available
  const hasData = currentData?.data?.data?.length > 0;
  // Get the items and total count from the API response
  const items = currentData?.data?.data || [];

  return (
    <div className="notifications-box">
      <div className="dropdown" ref={notificationRef}>
        <button
          className="notifications-drop-btn dropdown-toggle"
          type="button"
          onClick={handleNotification}
        >
          <span className="notification-count">{notificationCount}</span>
          <NotificationIcon />
        </button>
        <div className={`dropdown-menu ${showNotification ? "show" : ""}`}>
          <div className="notifications-top-content">
            <h4 className="title">Notifications</h4>
          </div>
          <div className="notifications-info-wrapper">
            <div className="notifications-info-list">
              {hasData ? (
                <ul>
                  {items?.map((item: TNotification, index: number) => (
                    <li key={index}>
                      <Link className="list-item" href="#">
                        <div className="icon">
                          <NotificationIcon />
                        </div>
                        <div className="content">
                          <h5 className="title">{item?.subject}</h5>
                          <span className="info">{item?.createdAt}</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="no-data-message d-flex justify-content-center text-danger">
                  <p className="text-warning">No notifications found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notification;
