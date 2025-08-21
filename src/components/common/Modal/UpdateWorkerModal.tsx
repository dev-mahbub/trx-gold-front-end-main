import ErrorMassage from "@/components/forms/ErrorMassage";
import { useUpdateWorkerMutation } from "@/redux/features/admin/adminApi";
import { TUpdateWorker } from "@/types";
import { TWorkerData } from "@/types/worker.interface";
import React, { useRef } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import NiceSelect from "../NiceSelect";

interface propsType {
  workerData: TWorkerData | null;
  refetch: any;
}

interface TLabel {
  id: number;
  title: string;
}
const lavelData: TLabel[] = [
  {
    id: 1,
    title: "Level 1",
  },
  {
    id: 2,
    title: "Level 2",
  },
  {
    id: 3,
    title: "Level 3",
  },
  {
    id: 4,
    title: "Level 4",
  },
  {
    id: 5,
    title: "Level 5",
  },
];

interface Tcommition {
  id: number;
  title: string;
  value: boolean;
}
const commissionStatus: Tcommition[] = [
  {
    id: 1,
    title: "Active",
    value: true,
  },
  {
    id: 2,
    title: "Inactive",
    value: false,
  },
];

const UpdateWorkerModal = ({ workerData, refetch }: propsType) => {
  const [updateWorkerInfo] = useUpdateWorkerMutation();
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<TUpdateWorker>();

  const handleSalary = async (data: TUpdateWorker) => {
    const toastId = toast.loading("Loading...");
    const commision = Number(data?.commisionPercent);
    const commissionValue = data?.commistionActive;
    const id = workerData?._id;

    const workerUpdateData = {
      commistionActive: commissionValue,
      commisionPercent: commision || workerData?.commisionPercent,
      workerLevel: data?.workerLevel || workerData?.workerLevel,
    };

    try {
      const res = await updateWorkerInfo({ workerUpdateData, id });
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
        toast.success("Update Worker successfully!", {
          id: toastId,
          duration: 2000,
        });
        refetch();
        modalCloseRef.current?.click();
      }
    } catch (err) {
      toast.error("Failed to Update Worker", { id: toastId });
    }
  };

  return (
    <>
      {/* -- Modal -- */}
      <div
        className="modal fade"
        id="exampleModal4"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabIndex={-1}
        aria-labelledby="exampleModal4"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content modal_bg">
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
                          value={workerData?.name || ""}
                          placeholder="Enter User ID"
                          readOnly
                        />
                      </div>
                    </div>
                    <div className="rock-single-input">
                      <label className="rock-input-label" htmlFor="workerLevel">
                        Worker Level
                      </label>
                      <div className="input-select">
                        <NiceSelect
                          items={lavelData}
                          className=""
                          placeholder="Select lavel"
                          defaultCurrent={
                            lavelData.find(
                              (item) => item.title === workerData?.workerLevel
                            )?.id
                          }
                          onChange={(item) =>
                            setValue("workerLevel", item.title, {
                              shouldValidate: true,
                            })
                          }
                          name="lavel"
                          key={workerData?.workerLevel}
                        />
                      </div>
                      {errors.workerLevel && (
                        <ErrorMassage message={errors.workerLevel.message} />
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
                          defaultValue={workerData?.commisionPercent}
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
                    <div className="rock-single-input">
                      <label
                        className="rock-input-label"
                        htmlFor="commistionActive"
                      >
                        Commission Active
                      </label>
                      <div className="input-select">
                        <NiceSelect
                          items={commissionStatus}
                          className=""
                          placeholder="Select Commission Status"
                          defaultCurrent={
                            commissionStatus.find(
                              (item) =>
                                item.value === workerData?.commistionActive
                            )?.id
                          }
                          onChange={(item) =>
                            setValue("commistionActive", item.value, {
                              shouldValidate: true,
                            })
                          }
                          name="commistion"
                          key={workerData?.commistionActive?.toString()}
                        />
                      </div>
                      {errors.commistionActive && (
                        <ErrorMassage
                          message={errors.commistionActive.message}
                        />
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
                <button
                  type="submit"
                  className="btn modal-btn"
                  data-bs-dismiss="modal"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdateWorkerModal;
