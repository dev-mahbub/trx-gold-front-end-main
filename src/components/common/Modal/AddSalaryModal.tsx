import ErrorMassage from "@/components/forms/ErrorMassage";
import { useAddSalaryMutation } from "@/redux/features/admin/adminApi";
import { TCreateSalary } from "@/types";
import { TWorkerData } from "@/types/worker.interface";
import React, { useRef } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface propsType {
  workerData: TWorkerData | null;
}

const AddSalaryModal = ({ workerData }: propsType) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TCreateSalary>();

  const [addWorker, { error, isLoading }] = useAddSalaryMutation();
  const modalCloseRef = useRef<HTMLButtonElement>(null);

  const handleSalary = async (data: TCreateSalary) => {
    const toastId = toast.loading("Loading...");
    const salary = Number(data?.salaryAmount);
    const userInfo = {
      userId: workerData?._id,
      salaryAmount: salary,
    };

    try {
      const res = await addWorker(userInfo);
      if ("error" in res) {
        const fetchError = res.error;
        if (fetchError && "data" in fetchError) {
          toast.error((fetchError.data as { message: string }).message, {
            id: toastId,
            duration: 2000,
          });
        } else {
          toast.error("An unexpected error occurred.", { id: toastId });
        }
      } else {
        toast.success("Salary added successfully!", {
          id: toastId,
          duration: 2000,
        });
        modalCloseRef.current?.click(); // Programmatically close the modal
      }
    } catch (err) {
      toast.error("Failed to add salary.", { id: toastId });
    }
  };

  return (
    <>
      {/* -- Modal -- */}
      <div
        className="modal fade"
        id="salaryModal"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabIndex={-1}
        aria-labelledby="salaryModal"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content modal_bg">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="salaryModal">
                Add Salary
              </h1>
              <button
                ref={modalCloseRef}
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <form onSubmit={handleSubmit(handleSalary)}>
              <div className="modal-body">
                <div className="row justify-content-center">
                  <div className="col-xxl-12">
                    <div className="rock-single-input">
                      <label className="rock-input-label" htmlFor="uemail">
                        Name<span>*</span>
                      </label>
                      <div className="input-field">
                        <input
                          value={workerData?.name}
                          {...register("userId")}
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
                        htmlFor="salaryAmount"
                      >
                        Salary Amount
                      </label>
                      <div className="input-field">
                        <input
                          {...register("salaryAmount", {
                            required: "Salary Amount is required",
                          })}
                          placeholder="Enter Salary Amount"
                        />
                      </div>
                      {errors.salaryAmount && (
                        <ErrorMassage massage={errors.salaryAmount.message} />
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  ref={modalCloseRef}
                  type="button"
                  className="btn modal-close-btn"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button type="submit" className="btn modal-btn">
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

export default AddSalaryModal;
