import { baseApi } from "@/redux/api/baseApi";

const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    dashboardSummaryReports: builder.query({
      query: () => ({
        url: "/admin/summary-reports",
        method: "GET",
        providesTags: ["Summary"],
      }),
    }),
    addWorker: builder.mutation({
      query: (data) => ({
        url: "/admin/add-worker",
        method: "POST",
        body: data,
        invalidatesTags: ["users"],
      }),
    }),
    addSalary: builder.mutation({
      query: (data) => ({
        url: "/admin/create-salary",
        method: "POST",
        body: data,
      }),
    }),

    acceptOrRejectWithdrawRequest: builder.mutation({
      query: (data) => ({
        url: "/admin/action-withdraw-request",
        method: "PATCH",
        body: data,
        invalidatesTags: ["Withdraw", "Summary"],
      }),
    }),
    acceptOrRejectDepositRequest: builder.mutation({
      query: (data) => ({
        url: "/admin/accept-or-reject-deposits",
        method: "PATCH",
        body: data,
        invalidatesTags: ["Deposit"],
      }),
    }),
    updateWorker: builder.mutation({
      query: ({ workerUpdateData, id }) => ({
        url: `/admin/update-worker/${id}`,
        method: "PATCH",
        body: workerUpdateData,
        invalidatesTags: ["Worker"],
      }),
    }),

    workerList: builder.query({
      query: ({ page = 1, limit = 10 }) => ({
        url: `/admin/all-worker?limit=${limit}&page=${page}`,
        method: "GET",
        providesTags: ["Worker"],
      }),
    }),
    userList: builder.query({
      query: ({ page = 1, limit = 10 }) => ({
        url: `/admin/all-users?limit=${limit}&page=${page}`,
        method: "GET",
        providesTags: ["users"],
      }),
    }),
    workersSalaryList: builder.query({
      query: ({ page = 1, limit = 10 }) => ({
        url: `/admin/all-salary?limit=${limit}&page=${page}`,
        method: "GET",
      }),
    }),
    activeUsers: builder.query({
      query: ({ status }) => ({
        url: `/admin/all-users?filterQuery=${status}`,
        method: "GET",
      }),
    }),
    activeWorkers: builder.query({
      query: ({ status }) => ({
        url: `/admin/all-worker?filterQuery=${status}`,
        method: "GET",
      }),
    }),
    pendingDeposit: builder.query({
      query: ({ status }) => ({
        url: `/admin/get-deposits?filterQuery=${status}`,
        method: "GET",
        providesTags: ["Deposit"],
      }),
    }),
    pendingWithdraw: builder.query({
      query: ({ status }) => ({
        url: `/admin/all-withdraw?filterQuery=${status}`,
        method: "GET",
        providesTags: ["Withdraw"],
      }),
    }),
    depositList: builder.query({
      query: ({ page = 1, limit = 10 }) => ({
        url: `/admin/get-deposits?limit=${limit}&page=${page}`,
        method: "GET",
        providesTags: ["Deposit"],
      }),
    }),
    withdrawList: builder.query({
      query: ({ page = 1, limit = 10 }) => ({
        url: `/admin/all-withdraw?limit=${limit}&page=${page}`,
        method: "GET",
        providesTags: ["Withdraw"],
      }),
    }),
    siteSettings: builder.query({
      query: () => ({
        url: `/settings/get-site-settings`,
        method: "GET",
        providesTags: ["Settings"],
      }),
    }),
    updateSettings: builder.mutation({
      query: ({ settingsInfo, id }) => ({
        url: `/settings/update-site-settings/${id}`,
        method: "PATCH",
        body: settingsInfo,
        invalidatesTags: ["Settings"],
      }),
    }),
    userProfitList: builder.query({
      query: ({ page = 1, limit = 10 }) => ({
        url: `/admin/all-user-profit?limit=${limit}&page=${page}`,
        method: "GET",
      }),
    }),
    workerReferralList: builder.query({
      query: ({ page = 1, limit = 10 }) => ({
        url: `/admin/referral-list?limit=${limit}&page=${page}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useDashboardSummaryReportsQuery,
  useAddWorkerMutation,
  useAddSalaryMutation,
  useAcceptOrRejectWithdrawRequestMutation,
  useAcceptOrRejectDepositRequestMutation,
  useUpdateSettingsMutation,
  useUpdateWorkerMutation,
  useWorkerListQuery,
  useWorkersSalaryListQuery,
  usePendingDepositQuery,
  usePendingWithdrawQuery,
  useDepositListQuery,
  useUserListQuery,
  useWithdrawListQuery,
  useActiveUsersQuery,
  useUserProfitListQuery,
  useWorkerReferralListQuery,
  useActiveWorkersQuery,
  useSiteSettingsQuery,
} = adminApi;
