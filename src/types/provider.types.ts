
import React from "react";
// context api data type
export interface AppContextType {
  scrollDirection?: string;
  setScrollDirection?: React.Dispatch<React.SetStateAction<string>> | undefined;
  niceSelectData: string;
  setNiceSelectData: React.Dispatch<React.SetStateAction<string>>;
  sidebaClose: boolean;
  setSidebarClose: React.Dispatch<React.SetStateAction<boolean>>;
  handleToggleSidebar:()=>void;
  notificationCount:number;
  setNotificationCount:React.Dispatch<React.SetStateAction<number>>;
  adminNotificationCount:number;
  setAdminNotificationCount:React.Dispatch<React.SetStateAction<number>>;
}


//text type
export interface InputFormData {
  amount: string;
}
//search type
export interface SearchFormData {
  text: string;
}

