
import Image from "next/image";
import React from "react";
import profileAvatar from "../../../../public/assets/images/profile/profile-avater.png";
import EditIcon from "@/svg/profile/EditIcon";
import UserProfileUpdate from "@/components/forms/profile/UserProfileUpdate";
import useGlobalContext from "@/hooks/use-context";
import WorkerProfileUpdate from "@/components/forms/profile/WokerProfileUpdate";

const WorkerProfile = () => {
  const { sidebaClose } = useGlobalContext();
  return (
    <>
      <div className={`rock-page-body ${sidebaClose ? 'sidebar_close' : ''}`}>
        {/* -- Container-fluid starts-- */}
        <div className="container-fluid default-page">
          <div className="row gy-24">
            <div className="col-xl-12">
              <div className="rock-profile-settings-area">
                <div className="rock-dashboard-card">
                  <div className="rock-dashboard-title-inner">
                    <h3 className="rock-dashboard-tile">Profile Settings</h3>
                  </div>
                  <div className="rock-profile-settings-wrapper">
                    <div className="rock-profile-avater">
                      <h4 className="title">Avatar</h4>
                      <div className="thumb-wrapper">
                        <div className="thumb">
                          <Image src={profileAvatar} style={{ width: "100%", height: "auto" }} alt="profile-avater" />
                        </div>
                        <button type="button" className="edit-btn">
                          <EditIcon />
                        </button>
                      </div>
                    </div>
                    <WorkerProfileUpdate />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* -- Container-fluid Ends-- */}
      </div>
    </>
  );
};

export default WorkerProfile;
