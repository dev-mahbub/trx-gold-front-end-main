import Image from 'next/image';
import React from 'react';
import CheckboxImg from '../../../../public/assets/images/icons/checkbox.svg'
import Link from 'next/link';
import DepositWhiteIcon from '@/svg/DepositWhiteIcon';

const WorkerDepositeSuccess = () => {
  return (
    <div>
      <div className="rock-page-body">
        <div className="container-fluid default-page">
          <div className="row gy-30">
            <div className="col-xxl-12">
              <div className="rock-dashboard-card">
                <div className="rock-add-mony-modal">
                  <div className="rock-add-mony-content">
                    <div className="thumb">
                      <Image src={CheckboxImg} style={{ width: "128px", height: "auto" }} alt="information-circle" />
                    </div>
                    <h4 className="title">Deposit Successfully</h4>
                    <p className="description">The amount has been deposit successfully</p>
                    <div className="btn-inner">
                      <Link className="site-btn gradient-btn radius-12 xs-w-100" href="/dashboard">
                        Back To Home
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerDepositeSuccess;