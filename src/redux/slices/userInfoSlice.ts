

import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { TUser } from "@/types";


type TStateProps = {
  userInfo: TUser | null ;
}

const initialState: TStateProps = {
  userInfo: null,
};

const userSlice = createSlice({
  name: "userInfo",
  initialState: initialState,
  reducers: {
    getLoginUserInfo: (state, action) => {
      const userdata = action.payload;
      state.userInfo = userdata;
    },
  },
});

export const { getLoginUserInfo } = userSlice.actions;
export default userSlice.reducer;
export const currentLoginUserInfo = (state: RootState) => state.userInfo.userInfo;