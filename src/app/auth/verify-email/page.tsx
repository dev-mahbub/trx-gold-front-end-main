import Link from "next/link";
import React from "react";
import logoImg from "../../../../public/assets/images/logo/logo-main.png";
import shapeOne from "../../../../public/assets/images/rock-shapes/auth/auth-01.png";
import shapeTwo from "../../../../public/assets/images/rock-shapes/auth/auth-02.png";
import Image from "next/image";
import MetaData from "@/hooks/useMetaData";
import EmailVerify from "@/components/forms/EmailVerify";

const EmailVerifyMain = () => {
  return (
    <>
      <MetaData pageTitle="Email Verify">
        <main className="rock-auth-bg">
          <section className="rock-auth-section fix">
            <div className="container">
              <div className="rock-auth-wrapper">
                <div className="rock-auth-main">
                  <div className="rock-auth-logo">
                    <Link href="/" className="logo-wrapper">
                      <Image
                        src={logoImg}
                        style={{ width: "100%", height: "auto" }}
                        priority
                        alt="logo"
                      />
                    </Link>
                  </div>
                  <div className="rock-auth-main-inner">
                    <div className="rock-auth-from">
                      <div className="rock-auth-content">
                        <h3 className="title">Enter Verification Code</h3>
                        <p className="description">
                          {" "}
                          Check Your Email <strong>
                            Inbox or Spam
                          </strong> Folder <br /> We Send You A Verification
                          Code For Verify Your Email.
                        </p>
                      </div>
                      <EmailVerify />
                    </div>
                  </div>
                </div>
                <div className="rock-auth-shapes">
                  <div className="shape-one">
                    <Image
                      style={{ width: "100%", height: "auto" }}
                      src={shapeOne}
                      alt="auth shape"
                    />
                  </div>
                  <div className="shape-two">
                    <Image
                      style={{ width: "auto", height: "auto" }}
                      src={shapeTwo}
                      alt="auth shape"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </MetaData>
    </>
  );
};

export default EmailVerifyMain;
