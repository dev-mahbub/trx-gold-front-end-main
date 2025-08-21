import { baseApi } from "@/redux/api/baseApi";

const commonApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    //user, worker and admin use this api
    updateProfile: builder.mutation({
      query: ({ updateProfileData, id }) => ({
        url: `/auth/update-profile/${id}`,
        method: "PUT",
        body: updateProfileData,
        invalidatesTags: ["UserInfo"],
      }),
    }),
    //user and worker use this api
    dashboardSummary: builder.query({
      query: (id) => ({
        url: `/deposit/deposit-summary/${id}`,
        method: "GET",
      }),
    }),
    //user and worker use this api
    addDeposit: builder.mutation({
      query: (userInfo) => ({
        url: "/deposit/add-deposit",
        method: "POST",
        body: userInfo,
      }),
    }),
    //user and worker use this api
    singleUserDeposit: builder.query({
      query: ({ id, page = 1, limit = 50 }) => ({
        url: `deposit/single-user-deposits/${id}?limit=${limit}&page=${page}`,
        method: "GET",
      }),
    }),
    //user and worker use this api
    singleUserWithdraw: builder.query({
      query: (id) => ({
        url: `/withdraw/single-user-withdraw-list/${id}?limit=50&page=1`,
        method: "GET",
      }),
    }),
    //user and worker use this api
    profitList: builder.query({
      query: ({ id, page = 1, limit = 10 }) => ({
        url: `/profit/user-profit/${id}?limit=${limit}&page=${page}`,
        method: "GET",
      }),
    }),
    //user and worker use this api
    notificationList: builder.query({
      query: ({ id }) => ({
        url: `/notification/all-notification/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useUpdateProfileMutation,
  useDashboardSummaryQuery,
  useAddDepositMutation,
  useSingleUserDepositQuery,
  useSingleUserWithdrawQuery,
  useProfitListQuery,
  useNotificationListQuery,
} = commonApi;
