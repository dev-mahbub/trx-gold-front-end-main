//@refresh
import MetaData from "@/hooks/useMetaData";
import Image from "next/image";
import LoginForm from "@/components/forms/LoginForm";
import logoImg from "../../public/assets/images/logo/logo-main.png";
import shapeOne from "../../public/assets/images/rock-shapes/auth/auth-01.png";
import shapeTwo from "../../public/assets/images/rock-shapes/auth/auth-02.png";

const Home = () => {
  return (
    <>
      <MetaData pageTitle="Account Login">
        <main className="rock-auth-bg">
          <section className="rock-auth-section fix">
            <div className="container">
              <div className="rock-auth-wrapper">
                <div className="rock-auth-main">
                  <div className="rock-auth-logo">
                    <div className="logo-wrapper">
                      <Image src={logoImg} priority alt="logo" />
                    </div>
                  </div>
                  <div className="rock-auth-main-inner">
                    <div className="rock-auth-from">
                      <div className="rock-auth-content">
                        <h3 className="title">Welcome Back!</h3>
                        <p className="description">Sign in to continue with Trx Gold Panel</p>
                      </div>
                      <LoginForm />
                    </div>
                  </div>
                </div>
                <div className="rock-auth-shapes">
                  <div className="shape-one">
                    <Image style={{ width: "100%", height: "auto" }} priority src={shapeOne} alt="auth shape" />
                  </div>
                  <div className="shape-two">
                    <Image style={{ width: "100%", height: "auto" }} priority src={shapeTwo} alt="auth shape" />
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

export default Home;
