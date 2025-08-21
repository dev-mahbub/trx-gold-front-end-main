import NiceSelect from "@/components/common/NiceSelect";
import { selectGender } from "@/data/dropdown-data";
import CalenderIcon from "@/svg/CalenderIcon";
import Image from "next/image";
import React from "react";
import { useForm } from "react-hook-form";
import profileAvatar from "../../../../public/assets/images/profile/profile-avater.png";


const AdminProfile = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    watch,
  } = useForm();
  return (
    <>
      <div className="rock-page-body">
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
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g filter="url(#filter0_i_2356_16840)">
                              <rect
                                width="24"
                                height="24"
                                rx="12"
                                fill="url(#paint0_linear_2356_16840)"
                              />
                              <rect
                                x="0.5"
                                y="0.5"
                                width="23"
                                height="23"
                                rx="11.5"
                                stroke="white"
                                stroke-opacity="0.08"
                              />
                              <path
                                opacity="0.4"
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M6 17.6822C6 17.4273 6.20664 17.2207 6.46154 17.2207H17.5385C17.7934 17.2207 18 17.4273 18 17.6822C18 17.9371 17.7934 18.1438 17.5385 18.1438H6.46154C6.20664 18.1438 6 17.9371 6 17.6822Z"
                                fill="white"
                              />
                              <path
                                d="M9.11677 15.8292L11.2292 15.5274C11.5339 15.4839 11.8163 15.3427 12.0339 15.125L16.1129 11.0461C16.1129 11.0461 15.1069 11.0461 14.101 10.0402C13.0951 9.03424 13.0951 8.02832 13.0951 8.02832L9.01617 12.1072C8.79852 12.3249 8.65733 12.6073 8.6138 12.912L8.31203 15.0244C8.24496 15.4938 8.64733 15.8962 9.11677 15.8292Z"
                                fill="white"
                              />
                              <path
                                opacity="0.4"
                                d="M17.1174 8.02806L16.1115 7.02214C15.556 6.46658 14.6552 6.46658 14.0997 7.02214L13.0938 8.02806C13.0938 8.02806 13.0938 9.03398 14.0997 10.0399C15.1056 11.0458 16.1115 11.0458 16.1115 11.0458L17.1174 10.0399C17.673 9.48435 17.673 8.58361 17.1174 8.02806Z"
                                fill="white"
                              />
                            </g>
                            <defs>
                              <filter
                                id="filter0_i_2356_16840"
                                x="-4"
                                y="0"
                                width="28"
                                height="28"
                                filterUnits="userSpaceOnUse"
                                color-interpolation-filters="sRGB"
                              >
                                <feFlood
                                  flood-opacity="0"
                                  result="BackgroundImageFix"
                                />
                                <feBlend
                                  mode="normal"
                                  in="SourceGraphic"
                                  in2="BackgroundImageFix"
                                  result="shape"
                                />
                                <feColorMatrix
                                  in="SourceAlpha"
                                  type="matrix"
                                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                  result="hardAlpha"
                                />
                                <feOffset dx="-4" dy="4" />
                                <feGaussianBlur stdDeviation="5" />
                                <feComposite
                                  in2="hardAlpha"
                                  operator="arithmetic"
                                  k2="-1"
                                  k3="1"
                                />
                                <feColorMatrix
                                  type="matrix"
                                  values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0"
                                />
                                <feBlend
                                  mode="normal"
                                  in2="shape"
                                  result="effect1_innerShadow_2356_16840"
                                />
                              </filter>
                              <linearGradient
                                id="paint0_linear_2356_16840"
                                x1="0"
                                y1="0"
                                x2="24"
                                y2="24"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop stop-color="#FDD819" />
                                <stop offset="1" stop-color="#F81717" />
                              </linearGradient>
                            </defs>
                          </svg>
                        </button>
                      </div>
                    </div>
                    <form action="#">
                      <div className="row gy-24 gx-20">
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="fname">
                              First Name
                            </label>
                            <div className="input-field">
                              <input
                                type="text"
                                id="fname"
                                name="fname"
                                className="box-input"
                                required
                                value="Brandon"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="lname">
                              Last Name
                            </label>
                            <div className="input-field">
                              <input
                                type="text"
                                id="lname"
                                name="lname"
                                className="box-input"
                                required
                                value="Donnelly"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="uname">
                              Username
                            </label>
                            <div className="input-field">
                              <input
                                type="text"
                                id="uname"
                                name="uname"
                                className="box-input"
                                required
                                value="Brandon456"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <div className="single-input">
                              <label className="input-label" htmlFor="lname">
                                Gender
                              </label>
                              <div className="input-select">
                                <NiceSelect
                                  items={selectGender}
                                  className=""
                                  placeholder="Select Gender"
                                  onChange={(item) =>
                                    setValue("gender", item.title, {
                                      shouldValidate: true,
                                    })
                                  }
                                  key={1}
                                  name="Select Gender"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label">Date of Birth</label>
                            <div className="input-field">
                              <input
                                type="text"
                                id="d_today"
                                placeholder="dd/mm/yyyy"
                              />
                              <div className="input-icon">
                                <CalenderIcon />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="uemail">
                              Email Address
                            </label>
                            <div className="input-field">
                              <input
                                type="email"
                                id="uemail"
                                name="uemail"
                                className="box-input"
                                required
                                value="user@Trx Gold.com"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="uphone">
                              Phone
                            </label>
                            <div className="input-field">
                              <input
                                type="tel"
                                id="uphone"
                                name="uphone"
                                className="box-input"
                                required
                                value="016452364885"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="ucountry">
                              Phone
                            </label>
                            <div className="input-field">
                              <input
                                type="tel"
                                id="ucountry"
                                name="ucountry"
                                className="box-input"
                                required
                                value="Bangladesh"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="ucountry">
                              City
                            </label>
                            <div className="input-field">
                              <input
                                type="tel"
                                id="ucountry"
                                name="ucountry"
                                className="box-input"
                                required
                                value="Dhaka"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="ucity">
                              Zip
                            </label>
                            <div className="input-field">
                              <input
                                type="tel"
                                id="ucity"
                                name="ucity"
                                className="box-input"
                                required
                                value="1230"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label className="input-label" htmlFor="uaddress">
                              Address
                            </label>
                            <div className="input-field">
                              <input
                                type="tel"
                                id="uaddress"
                                name="uaddress"
                                className="box-input"
                                required
                                value="uttara, dhaka 1230, Bangladesh"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-4 col-xl-4 col-lg-6 col-md-6">
                          <div className="rock-single-input">
                            <label
                              className="input-label"
                              htmlFor="uJoining-date"
                            >
                              Joining Date
                            </label>
                            <div className="input-field disabled">
                              <input
                                type="tel"
                                id="uJoining-date"
                                name="uJoining-date"
                                className="box-input"
                                placeholder="Sat, Sep 16, 2023 5:14 PM"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-xxl-12">
                          <div className="rock-input-btn-wrap justify-content-end">
                            <button
                              type="button"
                              className="site-btn gradient-btn radius-10 xs-w-100"
                            >
                              Save Chnages
                              <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  opacity="0.4"
                                  d="M19 13C19 17.4183 15.4183 21 11 21C6.58172 21 3 17.4183 3 13C3 8.58172 6.58172 5 11 5C15.4183 5 19 8.58172 19 13Z"
                                  fill="white"
                                />
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M16 3.75C15.5858 3.75 15.25 3.41421 15.25 3C15.25 2.58579 15.5858 2.25 16 2.25H21C21.4142 2.25 21.75 2.58579 21.75 3V8C21.75 8.41421 21.4142 8.75 21 8.75C20.5858 8.75 20.25 8.41421 20.25 8V4.81066L10.5303 14.5303C10.2374 14.8232 9.76256 14.8232 9.46967 14.5303C9.17678 14.2374 9.17678 13.7626 9.46967 13.4697L19.1893 3.75H16Z"
                                  fill="white"
                                />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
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

export default AdminProfile;
