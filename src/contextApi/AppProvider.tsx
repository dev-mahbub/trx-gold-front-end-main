"use client";

import React, { createContext, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { getLoginUserInfo } from "@/redux/slices/userInfoSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useGetUserInfoMutation } from "@/redux/features/auth/authApi";
import { currentUserToken, logOut } from "@/redux/features/auth/authSlice";
import { AppContextType } from "@/types";
import { jwtDecode } from "jwt-decode";

export const AppContext = createContext<AppContextType | undefined>(undefined);
const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const pathName = usePathname();
  const [scrollDirection, setScrollDirection] = useState("up");
  const [niceSelectData, setNiceSelectData] = useState<string>("no-data");
  const [sidebaClose, setSidebarClose] = useState(false);
  const dispatch = useAppDispatch();
  const [getUserInfo] = useGetUserInfoMutation();
  const userToken = useAppSelector(currentUserToken);
  const [notificationCount, setNotificationCount] = useState<number>(0);
  const [adminNotificationCount, setAdminNotificationCount] =
    useState<number>(0);

  const handleToggleSidebar = () => {
    setSidebarClose(!sidebaClose);
  };

  useEffect(() => {
    const fetchData = async () => {
      if (userToken) {
        const token = {
          token: userToken,
        };
        try {
          // Perform the asynchronous operation
          const res = await getUserInfo(token);
          // new code
          if (token) {
            const decodedToken: any = jwtDecode(userToken);
            const expirationTime = decodedToken.exp * 1000; // Convert expiration time to milliseconds.
            const currentTime = Date.now();

            const timeUntilExpiration = expirationTime - currentTime;
            setTimeout(() => {
              dispatch(logOut());
            }, timeUntilExpiration);
          }
          // end new code

          // Check for errors in the response
          if ("error" in res) {
            // Handle error
          } else {
            // Dispatch action with the response data
            dispatch(getLoginUserInfo(res?.data?.data));
          }
        } catch (error) {
          console.error("Error fetching vendor info:", error);
          // Handle error
        }
      }
    };

    // Call the fetchData function immediately
    fetchData();
  }, [userToken, dispatch, getUserInfo]);

  useEffect(() => {
    setNiceSelectData("no-data");
  }, [pathName]);

  const contextValue: AppContextType = {
    scrollDirection,
    setScrollDirection,
    setNiceSelectData,
    niceSelectData,
    sidebaClose,
    setSidebarClose,
    handleToggleSidebar,
    setNotificationCount,
    notificationCount,
    adminNotificationCount,
    setAdminNotificationCount,
  };

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  );
};

export default AppProvider;
