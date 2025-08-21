import Image from 'next/image';
import React from 'react';
import CheckboxImg from '../../../../public/assets/images/icons/checkbox.svg'
import SendMoneyIcon from '@/svg/SendMoneyIcon';
import Link from 'next/link';

const WorkerWithdrawSuccess = () => {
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
                    <h4 className="title">Withdraw Request Successful</h4>
                    <p className="description">The amount will be transferred to your account when admin approved.</p>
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

export default WorkerWithdrawSuccess;