import { baseApi } from "@/redux/api/baseApi";

const userApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
      withdrawRequest: builder.mutation({
        query: (userInfo) => ({
          url: "/withdraw/withdraw-request",
          method: "POST",
          body: userInfo
        }),
      }),
    })
  })

  export const {useWithdrawRequestMutation} = userApi;