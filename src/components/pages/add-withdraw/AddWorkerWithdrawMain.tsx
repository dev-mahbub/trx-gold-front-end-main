import ErrorMassageTwo from "@/components/forms/ErrorMassageTwo";
import { isCustomError } from "@/hooks/custom-error";
import { useAdminWithdrawRequestMutation } from "@/redux/features/worker/workerApi";
import { useAppSelector } from "@/redux/hooks";
import { currentLoginUserInfo } from "@/redux/slices/userInfoSlice";
import DollarIconWhite from "@/svg/DollarIconWhite";
import WithdrawIconWhite from "@/svg/WithdrawIconWhite";
import { TWorkerWithdrawFormInput } from "@/types/withdraw.types";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const AddWorkerWithdrawMain = () => {
  const [withdrawAmount, setWitdrawAmount] = useState<number | null>(null);
  const [displayError, setDisplayError] = useState(true);
  const userInfo = useAppSelector(currentLoginUserInfo);
  const { register, handleSubmit, setValue } =
    useForm<TWorkerWithdrawFormInput>();
  const router = useRouter();
  const [addWithdraw, { isLoading, error }] = useAdminWithdrawRequestMutation();

  const onSubmit = async (data: TWorkerWithdrawFormInput) => {
    try {
      const userDepositInfo = {
        userId: userInfo?._id,
        withdrawalAmount: parseFloat(data.amount),
        paymentMethod: "",
        accountNumber: "",
      };
      const res = await addWithdraw(userDepositInfo);
      if ("error" in res) {
        setDisplayError(true);
      } else {
        const toastId = toast.loading("Loading...");
        toast.success(res?.data?.message, { id: toastId, duration: 2000 });
        router.push(`/withdraw-success`);
      }
    } catch (err) {}
  };

  return (
    <>
      <div className="rock-page-body">
        <div className="container-fluid default-page">
          <div className="row gy-30">
            <div className="col-xxl-12">
              <div className="rock-withdraw-area">
                <div className="rock-dashboard-card">
                  <div className="rock-dashboard-title-inner">
                    <div className="content">
                      <h3 className="rock-dashboard-tile">Withdraw Money</h3>
                      <p className="description">Enter your withdraw details</p>
                    </div>
                  </div>
                  <div className="rock-add-mony-wrapper">
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <div className="row gy-30">
                        <div className="col-xxl-6 col-xl-6 col-lg-6 ">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="">
                              Enter Amount
                            </label>
                            <div className="input-field">
                              <input
                                type="number"
                                className="box-input"
                                {...register("amount", {
                                  required:
                                    "Please enter the amount you wish to withdraw.",
                                  onChange: (e) =>
                                    setWitdrawAmount(
                                      e.target.value
                                        ? parseFloat(e.target.value)
                                        : null
                                    ),
                                })}
                                placeholder="Amount"
                              />
                              <span className="input-icon">
                                <DollarIconWhite />
                              </span>
                            </div>
                            <p className="input-description">Minimum 10 USD</p>
                          </div>
                          {isLoading ? (
                            <div
                              className="spinner-border text-warning"
                              role="status"
                            >
                              <span className="visually-hidden">
                                Loading...
                              </span>
                            </div>
                          ) : (
                            displayError &&
                            isCustomError(error) && (
                              <ErrorMassageTwo
                                massage={
                                  error.data.errorMessage ||
                                  error.data.message ||
                                  "An error occurred"
                                }
                              />
                            )
                          )}
                        </div>
                        <div className="col-xxl-6 col-xl-6 col-lg-6 ">
                          <div className="rock-add-mony-details">
                            <h4 className="title">Withdraw Details</h4>
                            <div className="rock-add-mony-list">
                              <ul>
                                <li>
                                  <span className="title">Withdraw Method</span>
                                  <span className="info">
                                    {withdrawAmount ? withdrawAmount : 0} USD
                                  </span>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="rock-input-btn-wrap justify-content-end">
                          <button
                            onClick={() => {
                              setValue("amount", "");
                              setWitdrawAmount(null);
                              setDisplayError(false);
                            }}
                            type="button"
                            className="site-btn outline-opcity-btn xs-w-100"
                          >
                            Clear
                          </button>
                          <button
                            type="submit"
                            className="site-btn gradient-btn radius-10 xs-w-100"
                          >
                            Withdraw Money
                            <WithdrawIconWhite />
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddWorkerWithdrawMain;
