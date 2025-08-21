
import MetaData from "@/hooks/useMetaData";
import Link from "next/link";
import React from "react";
import logoImg from "../../../../public/assets/images/logo/logo-main.png";
import shapeOne from "../../../../public/assets/images/rock-shapes/auth/auth-01.png";
import shapeTwo from "../../../../public/assets/images/rock-shapes/auth/auth-02.png";
import Image from "next/image";
import Register from "@/components/forms/Register";

const RegisterMain = () => {
  return (
    <>
      <main className="rock-auth-bg">
        <MetaData pageTitle="Create Account">
          {/* -- Create account section -- */}
          <section className="rock-auth-section fix">
            <div className="container">
              <div className="rock-auth-wrapper">
                <div className="rock-auth-main">
                  <div className="rock-auth-logo">
                    <Link href="/" className="logo-wrapper">
                      <Image src={logoImg} priority alt="logo" />
                    </Link>
                  </div>
                  <div className="rock-auth-main-inner">
                    <div className="rock-auth-from">
                      <div className="rock-auth-content">
                        <h3 className="title">Create an account</h3>
                        <p className="description">Register to continue with Trx Gold</p>
                      </div>
                      <Register />
                    </div>
                  </div>
                </div>
                <div className="rock-auth-shapes">
                  <div className="shape-one">
                    <Image style={{ width: "100%", height: "auto" }} src={shapeOne} alt="auth shape" />
                  </div>
                  <div className="shape-two">
                    <Image style={{ width: "100%", height: "auto" }} src={shapeTwo} alt="auth shape" />
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* -- Create account end -- */}
        </MetaData>
      </main>;
    </>
  )
};

export default RegisterMain;
