import { useUpdateWorkerMutation } from "@/redux/features/admin/adminApi";
import { TWorkerData } from "@/types/worker.interface";
import React, { useRef } from "react";
import { toast } from "sonner";
interface propsType {
  workerData: TWorkerData | null;
  refetch: any;
}

const ActiveCommissionModal = ({ workerData, refetch }: propsType) => {
  const [updateCommission] = useUpdateWorkerMutation();
  const modalCloseRef = useRef<HTMLButtonElement>(null);

  const handleSalary = async () => {
    const toastId = toast.loading("Loading...");
    const id = workerData?._id;
    const workerUpdateData = {
      commistionActive: true,
    };
    try {
      const res = await updateCommission({ workerUpdateData, id });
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
        toast.success("Commission Active successfully!", {
          id: toastId,
          duration: 2000,
        });
        refetch();
        modalCloseRef.current?.click(); // Programmatically close the modal
      }
    } catch (err) {
      toast.error("Failed to Commission Active.", { id: toastId });
    }
  };

  return (
    <>
      {/* -- Modal -- */}
      <div
        className="modal fade"
        id="exampleModal3"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabIndex={-1}
        aria-labelledby="exampleModal3"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content modal_bg">
            <div className="modal-body">
              <h3 className="text-center text-light">Commision Active</h3>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                No
              </button>
              <button
                type="button"
                className="btn btn-primary"
                data-bs-dismiss="modal"
                onClick={() => handleSalary()}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ActiveCommissionModal;
