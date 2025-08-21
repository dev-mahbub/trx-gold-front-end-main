import { baseApi } from "@/redux/api/baseApi";

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (userInfo) => ({
        url: "/auth/login",
        method: "POST",
        body: userInfo,
      }),
    }),
    getUserInfo: builder.mutation({
      query: (userInfo) => ({
        url: "/auth/user-info",
        method: "POST",
        body: userInfo,
        providesTags: ["UserInfo"],
      }),
    }),
    userRegister: builder.mutation({
      query: (userCratedData) => {
        console.log("user Created data redux => ", userCratedData);
        return {
          url: "/auth/register",
          method: "POST",
          body: userCratedData,
        };
      },
    }),
    emailVerify: builder.mutation({
      query: (verifyInfo) => ({
        url: "/auth/email-verify",
        method: "PUT",
        body: verifyInfo,
      }),
    }),
    resendCode: builder.mutation({
      query: (verifyInfo) => ({
        url: "/auth/resend-code",
        method: "POST",
        body: verifyInfo,
      }),
    }),
    forgotEmail: builder.mutation({
      query: (resendNewCode) => ({
        url: "/auth/forgot-password",
        method: "PUT",
        body: resendNewCode,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useGetUserInfoMutation,
  useUserRegisterMutation,
  useForgotEmailMutation,
  useEmailVerifyMutation,
  useResendCodeMutation,
} = authApi;
