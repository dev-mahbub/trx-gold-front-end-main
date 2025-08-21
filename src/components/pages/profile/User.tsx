import Image, { StaticImageData } from "next/image";
import React, { useState, useRef, useEffect } from "react";
import profileAvatar from "../../../../public/assets/images/profile/profile-avater.png"; // Import a placeholder image
import placeholderImage from "../../../../public/assets/images/profile/profile-avater.png"; // Import a placeholder image
import EditIcon from "@/svg/profile/EditIcon";
import UserProfileUpdate from "@/components/forms/profile/UserProfileUpdate";
import useGlobalContext from "@/hooks/use-context";
import { useAppSelector } from "@/redux/hooks";
import { currentLoginUserInfo } from "@/redux/slices/userInfoSlice";
import { useUpdateProfileMutation } from "@/redux/features/common/commonApi";
import { toast } from "sonner";

const UserProfile: React.FC = () => {
  const userInfo = useAppSelector(currentLoginUserInfo);
  const [updateProfile] = useUpdateProfileMutation();
  const { sidebaClose } = useGlobalContext();
  const [profilePic, setProfilePic] = useState<StaticImageData | string>(
    userInfo?.image || profileAvatar
  );
  const [loading, setLoading] = useState(false); // Loading state
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (userInfo?.image) {
      setProfilePic(userInfo.image);
    }
  }, [userInfo]);

  const handleSingleImgUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files ? e.target.files[0] : null;
    if (!file) {
      toast.error("No file selected");
      return;
    }

    setLoading(true); // Set loading state to true

    try {
      const imageUrl = await uploadImage(file);
      if (imageUrl) {
        setProfilePic(imageUrl);
        await handleProfileUpdate(imageUrl);
      }
    } catch (error: any) {
      toast.error(`Error uploading image: ${error.message}`);
      console.error("Error:", error);
    } finally {
      setLoading(false); // Reset loading state
    }
  };

  const uploadImage = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_URL}`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to upload image");
      }

      const data = await response.json();

      if (data.success) {
        return data.data.url;
      } else {
        throw new Error(data.message || "Unknown error during image upload");
      }
    } catch (error: any) {
      throw new Error(`Image upload failed: ${error.message}`);
    }
  };

  const handleProfileUpdate = async (imageUrl: string) => {
    if (userInfo && userInfo._id) {
      const updateProfileData = {
        image: imageUrl,
      };

      try {
        const res = await updateProfile({
          updateProfileData,
          id: userInfo._id,
        }).unwrap();
        toast.success(res.message || "Profile updated successfully");
      } catch (error: any) {
        toast.error(error?.data?.message || "Failed to update profile");
        console.error("Profile update error:", error);
      }
    } else {
      toast.error("User not found");
    }
  };

  return (
    <div className={`rock-page-body ${sidebaClose ? "sidebar_close" : ""}`}>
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
                        <Image
                          src={loading ? placeholderImage : profilePic}
                          width={150}
                          height={150}
                          alt="profile-avater"
                        />
                        <input
                          type="file"
                          onChange={handleSingleImgUpload}
                          ref={fileInputRef}
                          style={{ display: "none" }}
                        />
                      </div>
                      <button
                        type="button"
                        className="edit-btn"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <EditIcon />
                      </button>
                    </div>
                  </div>
                  <UserProfileUpdate />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
