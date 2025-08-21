
"use client"
import React from 'react';
import useGlobalContext from '@/hooks/use-context';
import Link from 'next/link';
import WorkerDepositForm from '@/components/forms/depositForm/WorkerDepositForm';

const WorkerAddDeposit = () => {
  const { sidebaClose } = useGlobalContext();
  return (
    <>
      <div className={`rock-page-body ${sidebaClose ? 'sidebar_close' : ''}`}>
        <div className="container-fluid default-page">
          <div className="row gy-30">
            <div className="col-xxl-12">
              <div className="rock-add-money-area">
                <div className="rock-dashboard-card">
                  <div className="rock-dashboard-title-inner">
                    <div className="content">
                      <h3 className="rock-dashboard-tile">Deposit Amount</h3>
                    </div>
                    <Link className="site-btn gradient-btn button-md radius-12" href="/deposits-list">Deposit History</Link>
                  </div>
                  <div className="rock-add-mony-wrapper">
                   <WorkerDepositForm/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WorkerAddDeposit;
