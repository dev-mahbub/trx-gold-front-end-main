import MetaData from "@/hooks/useMetaData";
import Link from "next/link";
import React from "react";

const globalErrorPage = () => {
  return (
    <>
      <MetaData pageTitle="404">
      <div className="rock-dashboard-bg">
      <div className="page-wrapper">
      <main>
      <section className="error-area">
        <div className="container container-small">
          <div className="row">
            <div className="col-lg-12">
              <div className="error-content">
                <div className="error-number text-warning">404</div>
                <h2 className="error-text">
                  Sorry! <br /> Page {`didn't`} found
                </h2>
                <p>
                  The page you are looking for might have been removed its name
                  changed or is temporarily unavailable.
                </p>
                <Link className="site-btn gradient-btn" href={`/dashboard`} type="submit">Back To Home</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      </main>
      </div>
      </div>
      </MetaData>
    </>
  );
};

export default globalErrorPage;
