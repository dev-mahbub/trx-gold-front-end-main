import { baseApi } from "@/redux/api/baseApi";

const workerApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
      adminWithdrawRequest: builder.mutation({
        query: (userInfo) => ({
          url: "/withdraw/worker-withdraw-request",
          method: "POST",
          body: userInfo
        }),
      }),
      salaryList: builder.query({
        query: ({id, page = 1, limit = 10}) => ({
          url: `/worker/single-worker-salary/${id}?limit=${limit}&page=${page}`,
          method: "GET",
        }),
      }),
      commisionList: builder.query({
        query: ({id, page = 1, limit = 10}) => ({
          url: `/worker/worker-commision/${id}?limit=${limit}&page=${page}`,
          method: "GET",
        }),
      }),
      referralList: builder.query({
        query: ({id, page = 1, limit = 10}) => ({
          url: `/worker/worker-referral-users/${id}?limit=${limit}&page=${page}`,
          method: "GET",
        }),
      }),
    })
  })

  export const {useAdminWithdrawRequestMutation, useSalaryListQuery,useCommisionListQuery, useReferralListQuery} = workerApi;