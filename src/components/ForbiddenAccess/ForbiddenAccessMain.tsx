"use client";
import DeniedAccessImg from "../../../public/assets/images/403-img/403-page.jpg";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const ForbiddenAccessMain = () => {
  return (
    <>
      <section>
        <div className="page-403-wrap">
          <div>
            <div className="page-403-img">
              <Image src={DeniedAccessImg} style={{ width: "100%", height: "auto" }} alt="img" />
            </div>
            <div className="page-403-content">
              <h2>Access Denied</h2>
              <p>You have not right permission to access this page.</p>
              <Link className="site-btn gradient-btn" href={`/dashboard`} type="submit">Back To Home</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ForbiddenAccessMain;
