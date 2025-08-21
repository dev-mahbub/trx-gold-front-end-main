import { RootState } from "@/redux/store";
import { createSlice } from "@reduxjs/toolkit";

export type TEmailVeirfyToken = {
  // code: null | string;
  token: null | string;
};

const initialState: TEmailVeirfyToken = {
  // code: null,
  token: null,
};

const emailVerifySlice = createSlice({
  name: "emailVerify",
  initialState: initialState,
  reducers: {
    setEmailtoken: (state, action) => {
      const { token } = action.payload;
      state.token = token;
    },
    removeSetEmailVerifyToken:(state)=>{
      state.token = null
  },
  },
});

export const { setEmailtoken , removeSetEmailVerifyToken} = emailVerifySlice.actions;
export default emailVerifySlice.reducer;

export const useCurrentVerifyToken = (state: RootState) =>
  state.emailVerify?.token;
