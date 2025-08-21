import ErrorMassage from "@/components/forms/ErrorMassage";
import { useAddWorkerMutation } from "@/redux/features/admin/adminApi";
import { useAppDispatch } from "@/redux/hooks";
import { TAddWorker, TUserData } from "@/types";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface propsType {
  userData: TUserData | null;
  refetch: any;
}

const AddWorkerModal = ({ userData, refetch }: propsType) => {
  const dispatch = useAppDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TAddWorker>();
  const [addWorker, { error, isLoading }] = useAddWorkerMutation();
  const onSubmit = async (data: TAddWorker) => {
    const toastId = toast.loading("Loading...");
    const commision = Number(data?.commisionPercent);
    const userInfo = {
      userId: userData?._id,
      commisionPercent: commision,
    };

    try {
      const res = await addWorker(userInfo);
      if ("error" in res) {
        // Type guard to check if it's a FetchBaseQueryError
        const fetchError = res.error as FetchBaseQueryError;
        if (fetchError && "data" in fetchError) {
          toast.error((fetchError.data as { message: string }).message, {
            id: toastId,
            duration: 2000,
          });
        } else {
          toast.error("An unexpected error occurred.", { id: toastId });
        }
      } else {
        toast.success(res?.data?.message, { id: toastId, duration: 2000 });
        refetch();
      }
    } catch (err) {}
  };

  return (
    <>
      {/* -- Modal -- */}
      <div
        className="modal fade"
        id="staticBackdrop"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabIndex={-1}
        aria-labelledby="staticBackdropLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content modal_bg">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="staticBackdropLabel">
                Modal title
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="modal-body">
                <div className="row justify-content-center">
                  <div className="col-xxl-12">
                    <div className="rock-single-input">
                      <label className="rock-input-label" htmlFor="uemail">
                        Name<span>*</span>
                      </label>
                      <div className="input-field">
                        <input
                          value={`${userData?.firstName} ${userData?.lastName}`}
                          {...register("userId", {
                            required: "User Id is required",
                          })}
                          placeholder="Enter User ID"
                          readOnly
                        />
                      </div>
                      {errors.userId && (
                        <ErrorMassage massage={errors.userId.message} />
                      )}
                    </div>
                    <div className="rock-single-input">
                      <label
                        className="rock-input-label"
                        htmlFor="commisionPercent"
                      >
                        Commision Percent
                      </label>
                      <div className="input-field">
                        <input
                          {...register("commisionPercent")}
                          placeholder="Enter Commision Percent"
                        />
                      </div>
                      {errors.commisionPercent && (
                        <ErrorMassage
                          massage={errors.commisionPercent.message}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  data-bs-dismiss="modal"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddWorkerModal;
