"use client";
import MetaData from "@/hooks/useMetaData";
import Link from "next/link";
import React from "react";

const HomePage = () => {
  return (
    <MetaData pageTitle="TRX Gold - Premier Investment Platform">
      <div className="landing-page">
        {/* Navigation */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
          <div className="container">
            <Link className="navbar-brand fw-bold text-warning" href="/">
              <img
                src="/assets/images/logo/logo-main.png"
                alt="TRX Gold"
                height="40"
              />
            </Link>
            <div className="navbar-nav ms-auto">
              <Link
                className="nav-link text-warning me-3"
                href="/auth/register"
              >
                Sign Up
              </Link>
              <Link
                className="btn btn-warning text-dark px-4"
                href="/dashboard"
              >
                Login
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="hero-section text-white position-relative overflow-hidden">
          <div className="container position-relative">
            <div className="row align-items-center min-vh-80 pt-5">
              <div className="col-lg-6">
                <div className="hero-content">
                  <div className="hero-badge mb-4">
                    <span className="badge bg-warning text-dark px-4 py-2 rounded-pill fs-6 fw-bold">
                      <i className="fas fa-chart-line me-2"></i>
                      #1 Investment Platform
                    </span>
                  </div>

                  <h1 className="hero-title display-3 fw-bold mb-4 position-relative">
                    <span className="hero-text-animation">Grow Your</span>
                    <br />
                    <span className="hero-text-highlight text-warning position-relative">
                      Wealth with TRX Gold
                      <div className="text-underline"></div>
                    </span>
                  </h1>

                  <p className="hero-description lead mb-5 text-light opacity-90">
                    Join thousands of successful investors earning{" "}
                    <strong className="text-warning">
                      guaranteed 100% returns
                    </strong>{" "}
                    over 10 months. Start your journey to financial freedom
                    today with our proven investment platform.
                  </p>

                  <div className="hero-stats row g-4 mb-5">
                    <div className="col-4">
                      <div className="stat-card text-center p-3 rounded-4 bg-white bg-opacity-10 backdrop-blur">
                        <div className="stat-icon mb-2">
                          <i className="fas fa-percentage text-warning fs-4"></i>
                        </div>
                        <h3 className="text-warning mb-1 fw-bold counter-number">
                          100
                        </h3>
                        <small className="text-light opacity-80">
                          % Return Guarantee
                        </small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="stat-card text-center p-3 rounded-4 bg-white bg-opacity-10 backdrop-blur">
                        <div className="stat-icon mb-2">
                          <i className="fas fa-calendar-alt text-warning fs-4"></i>
                        </div>
                        <h3 className="text-warning mb-1 fw-bold counter-number">
                          10
                        </h3>
                        <small className="text-light opacity-80">
                          Month Period
                        </small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="stat-card text-center p-3 rounded-4 bg-white bg-opacity-10 backdrop-blur">
                        <div className="stat-icon mb-2">
                          <i className="fas fa-coins text-warning fs-4"></i>
                        </div>
                        <h3 className="text-warning mb-1 fw-bold counter-number">
                          10
                        </h3>
                        <small className="text-light opacity-80">
                          % Monthly Profit
                        </small>
                      </div>
                    </div>
                  </div>

                  <div className="hero-cta">
                    <Link
                      href="/auth/register"
                      className="btn btn-warning btn-lg me-3 px-5 py-3 rounded-pill shadow-lg hero-cta-primary"
                    >
                      <i className="fas fa-rocket me-2"></i>
                      Start Investing Now
                    </Link>
                    <Link
                      href="#how-it-works"
                      className="btn btn-outline-light btn-lg px-4 py-3 rounded-pill hero-cta-secondary"
                    >
                      <i className="fas fa-play-circle me-2"></i>
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="hero-visual position-relative">
                  {/* Central Investment Dashboard */}
                  <div className="investment-dashboard position-relative">
                    <div className="dashboard-glow"></div>

                    {/* Main Dashboard Card */}
                    <div className="main-dashboard-card bg-white rounded-4 shadow-2xl p-4 position-relative">
                      <div className="card-header border-0 pb-3">
                        <div className="d-flex justify-content-between align-items-center">
                          <h6 className="text-dark fw-bold mb-0">
                            Investment Portfolio
                          </h6>
                          <span className="badge bg-success rounded-pill">
                            Live
                          </span>
                        </div>
                      </div>

                      <div className="investment-amount text-center py-4">
                        <div className="amount-label text-muted small mb-1">
                          Total Investment
                        </div>
                        <div className="amount-value display-6 fw-bold text-primary mb-2">
                          $25,000
                        </div>
                        <div className="profit-indicator">
                          <span className="text-success fw-bold">
                            <i className="fas fa-arrow-up me-1"></i>
                            +250% ROI
                          </span>
                        </div>
                      </div>

                      <div className="progress mb-3" style={{ height: "8px" }}>
                        <div
                          className="progress-bar bg-warning progress-bar-animated"
                          style={{ width: "75%" }}
                        ></div>
                      </div>

                      <div className="row g-3">
                        <div className="col-6">
                          <div className="mini-stat text-center p-2 bg-light rounded-3">
                            <div className="stat-value fw-bold text-success">
                              +$2,500
                            </div>
                            <div className="stat-label small text-muted">
                              This Month
                            </div>
                          </div>
                        </div>
                        <div className="col-6">
                          <div className="mini-stat text-center p-2 bg-light rounded-3">
                            <div className="stat-value fw-bold text-primary">
                              7/10
                            </div>
                            <div className="stat-label small text-muted">
                              Months
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Floating Cards */}
                    <div className="floating-profit-card card border-0 shadow-lg position-absolute">
                      <div className="card-body p-3 bg-gradient-success text-white">
                        <div className="d-flex align-items-center">
                          <div className="profit-icon me-3">
                            <i className="fas fa-arrow-trend-up fs-4"></i>
                          </div>
                          <div>
                            <div className="profit-label small opacity-90">
                              Monthly Profit
                            </div>
                            <div className="profit-amount h5 mb-0 fw-bold">
                              +$2,500
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="floating-agent-card card border-0 shadow-lg position-absolute">
                      <div className="card-body p-3 bg-gradient-warning text-dark">
                        <div className="d-flex align-items-center">
                          <div className="agent-icon me-3">
                            <i className="fas fa-users fs-4"></i>
                          </div>
                          <div>
                            <div className="agent-label small opacity-75">
                              Agent Commission
                            </div>
                            <div className="agent-amount h5 mb-0 fw-bold">
                              +$500
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Orbiting Elements */}
                    <div className="orbiting-elements">
                      <div className="orbit orbit-1">
                        <div className="orbit-item bg-warning rounded-circle d-flex align-items-center justify-content-center">
                          <i className="fas fa-dollar-sign text-dark"></i>
                        </div>
                      </div>
                      <div className="orbit orbit-2">
                        <div className="orbit-item bg-success rounded-circle d-flex align-items-center justify-content-center">
                          <i className="fas fa-chart-line text-white"></i>
                        </div>
                      </div>
                      <div className="orbit orbit-3">
                        <div className="orbit-item bg-primary rounded-circle d-flex align-items-center justify-content-center">
                          <i className="fas fa-shield-alt text-white"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section position-relative overflow-hidden">
          <div className="container position-relative">
            <div className="row">
              <div className="col-lg-10 mx-auto text-center mb-5">
                <div className="features-badge mb-4">
                  <span className="badge bg-primary text-white px-4 py-2 rounded-pill fs-6 fw-bold">
                    <i className="fas fa-star me-2"></i>
                    Why Choose Us
                  </span>
                </div>
                <h2 className="display-3 fw-bold mb-4 features-title">
                  Why Choose <span className="text-primary">TRX Gold</span>?
                </h2>
                <p className="lead text-muted px-lg-5 features-subtitle">
                  Experience the most secure and profitable investment platform
                  with guaranteed returns, advanced security, and exceptional
                  customer support
                </p>
              </div>
            </div>

            <div className="row g-4 justify-content-center">
              <div className="col-lg-4 col-md-6">
                <div className="enhanced-feature-card position-relative">
                  <div className="feature-card-glow feature-glow-1"></div>
                  <div className="feature-card-content">
                    <div className="feature-icon-container position-relative mb-4">
                      <div className="feature-icon-bg bg-gradient-security"></div>
                      <div className="feature-icon-main">
                        <i className="fas fa-shield-alt"></i>
                      </div>
                      <div className="feature-icon-pulse"></div>
                    </div>
                    <h4 className="fw-bold mb-3 feature-title">100% Secure</h4>
                    <p className="text-muted mb-4 feature-description">
                      Your investments are protected with bank-level security,
                      advanced encryption, and guaranteed returns backed by our
                      insurance policy.
                    </p>
                    <div className="feature-benefits">
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Bank-level encryption</span>
                      </div>
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Insurance protection</span>
                      </div>
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Regulatory compliance</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6">
                <div className="enhanced-feature-card position-relative">
                  <div className="feature-card-glow feature-glow-2"></div>
                  <div className="feature-card-content">
                    <div className="feature-icon-container position-relative mb-4">
                      <div className="feature-icon-bg bg-gradient-profit"></div>
                      <div className="feature-icon-main">
                        <i className="fas fa-chart-line"></i>
                      </div>
                      <div className="feature-icon-pulse"></div>
                    </div>
                    <h4 className="fw-bold mb-3 feature-title">
                      Guaranteed Profits
                    </h4>
                    <p className="text-muted mb-4 feature-description">
                      Earn consistent 10% monthly returns with 100% guarantee to
                      double your investment in just 10 months with our proven
                      system.
                    </p>
                    <div className="feature-benefits">
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>10% monthly returns</span>
                      </div>
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>100% guarantee</span>
                      </div>
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Proven track record</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6">
                <div className="enhanced-feature-card position-relative">
                  <div className="feature-card-glow feature-glow-3"></div>
                  <div className="feature-card-content">
                    <div className="feature-icon-container position-relative mb-4">
                      <div className="feature-icon-bg bg-gradient-referral"></div>
                      <div className="feature-icon-main">
                        <i className="fas fa-users"></i>
                      </div>
                      <div className="feature-icon-pulse"></div>
                    </div>
                    <h4 className="fw-bold mb-3 feature-title">
                      Referral Rewards
                    </h4>
                    <p className="text-muted mb-4 feature-description">
                      Become an agent and earn commission from every successful
                      referral investment plus monthly salary from admin with
                      unlimited earning potential.
                    </p>
                    <div className="feature-benefits">
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Commission per referral</span>
                      </div>
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Monthly salary</span>
                      </div>
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Unlimited earnings</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Features Row */}
            <div className="row g-4 mt-4 justify-content-center">
              <div className="col-lg-4 col-md-6">
                <div className="enhanced-feature-card position-relative">
                  <div className="feature-card-glow feature-glow-4"></div>
                  <div className="feature-card-content">
                    <div className="feature-icon-container position-relative mb-4">
                      <div className="feature-icon-bg bg-gradient-support"></div>
                      <div className="feature-icon-main">
                        <i className="fas fa-headset"></i>
                      </div>
                      <div className="feature-icon-pulse"></div>
                    </div>
                    <h4 className="fw-bold mb-3 feature-title">24/7 Support</h4>
                    <p className="text-muted mb-4 feature-description">
                      Get instant help from our expert support team available
                      round the clock via chat, email, and phone support.
                    </p>
                    <div className="feature-benefits">
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Live chat support</span>
                      </div>
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Expert assistance</span>
                      </div>
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Multiple channels</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6">
                <div className="enhanced-feature-card position-relative">
                  <div className="feature-card-glow feature-glow-5"></div>
                  <div className="feature-card-content">
                    <div className="feature-icon-container position-relative mb-4">
                      <div className="feature-icon-bg bg-gradient-withdraw"></div>
                      <div className="feature-icon-main">
                        <i className="fas fa-money-bill-wave"></i>
                      </div>
                      <div className="feature-icon-pulse"></div>
                    </div>
                    <h4 className="fw-bold mb-3 feature-title">
                      Easy Withdrawals
                    </h4>
                    <p className="text-muted mb-4 feature-description">
                      Withdraw your profits anytime with instant processing and
                      multiple payment methods for your convenience.
                    </p>
                    <div className="feature-benefits">
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Instant processing</span>
                      </div>
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Multiple methods</span>
                      </div>
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>No hidden fees</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6">
                <div className="enhanced-feature-card position-relative">
                  <div className="feature-card-glow feature-glow-6"></div>
                  <div className="feature-card-content">
                    <div className="feature-icon-container position-relative mb-4">
                      <div className="feature-icon-bg bg-gradient-transparency"></div>
                      <div className="feature-icon-main">
                        <i className="fas fa-eye"></i>
                      </div>
                      <div className="feature-icon-pulse"></div>
                    </div>
                    <h4 className="fw-bold mb-3 feature-title">
                      Full Transparency
                    </h4>
                    <p className="text-muted mb-4 feature-description">
                      Track your investments in real-time with detailed reports,
                      transaction history, and performance analytics.
                    </p>
                    <div className="feature-benefits">
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Real-time tracking</span>
                      </div>
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Detailed reports</span>
                      </div>
                      <div className="benefit-item">
                        <i className="fas fa-check-circle text-success me-2"></i>
                        <span>Performance analytics</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="row mt-5">
              <div className="col-12">
                <div className="features-stats-container">
                  <div className="row g-4 text-center">
                    <div className="col-lg-3 col-6">
                      <div className="stat-item">
                        <div className="stat-number text-primary">10K+</div>
                        <div className="stat-label">Happy Investors</div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-6">
                      <div className="stat-item">
                        <div className="stat-number text-success">$50M+</div>
                        <div className="stat-label">Total Invested</div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-6">
                      <div className="stat-item">
                        <div className="stat-number text-warning">99.9%</div>
                        <div className="stat-label">Success Rate</div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-6">
                      <div className="stat-item">
                        <div className="stat-number text-info">24/7</div>
                        <div className="stat-label">Support Available</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section - Modern Design */}
        <section
          id="how-it-works"
          className="modern-how-it-works-section position-relative overflow-hidden"
        >
          <div className="container position-relative">
            {/* Section Header */}
            <div className="row">
              <div className="col-lg-10 mx-auto text-center mb-5">
                <div className="works-section-badge mb-4">
                  <span className="badge bg-gradient-primary text-white px-4 py-2 rounded-pill fs-6 fw-bold">
                    <i className="fas fa-cogs me-2"></i>
                    Simple Process
                  </span>
                </div>
                <h2 className="display-2 fw-bold mb-4 works-main-title">
                  How It <span className="text-gradient-primary">Works</span>
                </h2>
                <p className="lead text-white opacity-90 px-lg-5 works-subtitle">
                  Start your investment journey with our streamlined 3-step
                  process designed for maximum simplicity and guaranteed results
                </p>
              </div>
            </div>

            {/* Advanced Progress Flow */}
            <div className="works-progress-flow d-none d-lg-block">
              <div className="progress-flow-line"></div>
              <div className="progress-flow-animated"></div>
              <div className="progress-dots">
                <div className="progress-dot dot-1"></div>
                <div className="progress-dot dot-2"></div>
                <div className="progress-dot dot-3"></div>
              </div>
            </div>

            {/* Modern Step Cards */}
            <div className="row g-5 justify-content-center position-relative">
              <div className="col-lg-4 col-md-6">
                <div className="modern-step-card step-card-1">
                  <div className="step-card-glow glow-primary"></div>
                  <div className="step-card-content">
                    {/* Step Number & Icon */}
                    <div className="step-header position-relative mb-4">
                      <div className="step-icon-container">
                        <div className="step-icon-bg bg-gradient-primary">
                          <div className="step-icon-inner">
                            <i className="fas fa-user-plus"></i>
                          </div>
                        </div>
                        <div className="step-number-badge">01</div>
                        <div className="step-icon-ripple"></div>
                      </div>
                    </div>

                    {/* Step Content */}
                    <div className="step-content text-center">
                      <h3 className="step-title fw-bold mb-3">
                        Create Account
                      </h3>
                      <p className="step-description text-white opacity-90 mb-4">
                        Join our platform as an investor or agent with your
                        unique invite code. Complete our secure verification
                        process in minutes.
                      </p>

                      {/* Step Features */}
                      <div className="step-features-list">
                        <div className="feature-point">
                          <i className="fas fa-check-circle text-success me-2"></i>
                          <span>Quick registration process</span>
                        </div>
                        <div className="feature-point">
                          <i className="fas fa-check-circle text-success me-2"></i>
                          <span>Secure identity verification</span>
                        </div>
                        <div className="feature-point">
                          <i className="fas fa-check-circle text-success me-2"></i>
                          <span>Instant account activation</span>
                        </div>
                      </div>

                      {/* Step Action */}
                      <div className="step-action mt-4">
                        <div className="step-duration">
                          <i className="fas fa-clock me-2"></i>
                          <small>Takes 2-3 minutes</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6">
                <div className="modern-step-card step-card-2">
                  <div className="step-card-glow glow-success"></div>
                  <div className="step-card-content">
                    {/* Step Number & Icon */}
                    <div className="step-header position-relative mb-4">
                      <div className="step-icon-container">
                        <div className="step-icon-bg bg-gradient-success">
                          <div className="step-icon-inner">
                            <i className="fas fa-dollar-sign"></i>
                          </div>
                        </div>
                        <div className="step-number-badge">02</div>
                        <div className="step-icon-ripple"></div>
                      </div>
                    </div>

                    {/* Step Content */}
                    <div className="step-content text-center">
                      <h3 className="step-title fw-bold mb-3">
                        Make Investment
                      </h3>
                      <p className="step-description text-white opacity-90 mb-4">
                        Choose your investment amount from flexible packages.
                        Start earning guaranteed monthly returns immediately.
                      </p>

                      {/* Step Features */}
                      <div className="step-features-list">
                        <div className="feature-point">
                          <i className="fas fa-check-circle text-success me-2"></i>
                          <span>Flexible investment amounts</span>
                        </div>
                        <div className="feature-point">
                          <i className="fas fa-check-circle text-success me-2"></i>
                          <span>Secure payment processing</span>
                        </div>
                        <div className="feature-point">
                          <i className="fas fa-check-circle text-success me-2"></i>
                          <span>Instant investment confirmation</span>
                        </div>
                      </div>

                      {/* Step Action */}
                      <div className="step-action mt-4">
                        <div className="step-duration">
                          <i className="fas fa-clock me-2"></i>
                          <small>Instant processing</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6">
                <div className="modern-step-card step-card-3">
                  <div className="step-card-glow glow-warning"></div>
                  <div className="step-card-content">
                    {/* Step Number & Icon */}
                    <div className="step-header position-relative mb-4">
                      <div className="step-icon-container">
                        <div className="step-icon-bg bg-gradient-warning">
                          <div className="step-icon-inner">
                            <i className="fas fa-chart-line"></i>
                          </div>
                        </div>
                        <div className="step-number-badge">03</div>
                        <div className="step-icon-ripple"></div>
                      </div>
                    </div>

                    {/* Step Content */}
                    <div className="step-content text-center">
                      <h3 className="step-title fw-bold mb-3">Earn Profits</h3>
                      <p className="step-description text-white opacity-90 mb-4">
                        Receive guaranteed 10% monthly returns and double your
                        investment in just 10 months with our proven system.
                      </p>

                      {/* Step Features */}
                      <div className="step-features-list">
                        <div className="feature-point">
                          <i className="fas fa-check-circle text-success me-2"></i>
                          <span>10% guaranteed monthly returns</span>
                        </div>
                        <div className="feature-point">
                          <i className="fas fa-check-circle text-success me-2"></i>
                          <span>100% profit guarantee</span>
                        </div>
                        <div className="feature-point">
                          <i className="fas fa-check-circle text-success me-2"></i>
                          <span>Easy profit withdrawals</span>
                        </div>
                      </div>

                      {/* Step Action */}
                      <div className="step-action mt-4">
                        <div className="step-duration">
                          <i className="fas fa-infinity me-2"></i>
                          <small>Continuous earnings</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="row mt-5">
              <div className="col-lg-8 mx-auto text-center">
                <div className="works-final-cta">
                  <div className="cta-content mb-4">
                    <h4 className="text-white mb-3">
                      Ready to Start Your Journey?
                    </h4>
                    <p className="text-white opacity-80">
                      Join thousands of successful investors today
                    </p>
                  </div>
                  <div className="cta-buttons">
                    <Link
                      href="/auth/register"
                      className="btn btn-gradient-primary btn-lg px-5 py-3 me-3 cta-primary-btn"
                    >
                      <i className="fas fa-rocket me-2"></i>
                      Get Started Now
                    </Link>
                    <Link
                      href="#investment-plans"
                      className="btn btn-outline-light btn-lg px-4 py-3 cta-secondary-btn"
                    >
                      <i className="fas fa-info-circle me-2"></i>
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Investment Plans Section - Premium Design */}
        <section
          id="investment-plans"
          className="premium-investment-plans-section position-relative overflow-hidden"
        >
          <div className="container position-relative">
            {/* Section Header */}
            <div className="row">
              <div className="col-lg-10 mx-auto text-center mb-5">
                <div className="plans-section-badge mb-4">
                  <span className="badge bg-gradient-gold text-dark px-4 py-2 rounded-pill fs-6 fw-bold">
                    <i className="fas fa-star me-2"></i>
                    Investment Opportunities
                  </span>
                </div>
                <h2 className="display-2 fw-bold mb-4 plans-main-title">
                  Choose Your{" "}
                  <span className="text-gradient-gold">Investment Path</span>
                </h2>
                <p className="lead text-muted px-lg-5 plans-subtitle">
                  Select the perfect plan that matches your financial goals and
                  start building wealth with our proven investment strategies
                </p>
              </div>
            </div>

            {/* Investment Cards */}
            <div className="row g-5 justify-content-center">
              {/* Investor Plan */}
              <div className="col-lg-5 col-md-6">
                <div className="premium-plan-card investor-plan">
                  <div className="plan-card-glow glow-investor"></div>
                  <div className="plan-card-content">
                    {/* Plan Header */}
                    <div className="plan-header position-relative">
                      <div className="plan-icon-container">
                        <div className="plan-icon-bg bg-gradient-investor">
                          <div className="plan-icon-main">
                            <i className="fas fa-user-tie"></i>
                          </div>
                        </div>
                        <div className="plan-badge investor-badge">
                          <span>POPULAR</span>
                        </div>
                      </div>
                      <h3 className="plan-title">Smart Investor</h3>
                      <p className="plan-subtitle">
                        Perfect for building long-term wealth
                      </p>
                    </div>

                    {/* Plan Features */}
                    <div className="plan-features-container">
                      <div className="plan-highlight">
                        <div className="highlight-number">100%</div>
                        <div className="highlight-text">Return Guarantee</div>
                        <div className="highlight-period">in 10 months</div>
                      </div>

                      <div className="features-list">
                        <div className="feature-item">
                          <div className="feature-icon">
                            <i className="fas fa-percentage"></i>
                          </div>
                          <div className="feature-content">
                            <h6>Monthly Returns</h6>
                            <span>
                              Guaranteed 10% monthly profit distribution
                            </span>
                          </div>
                        </div>

                        <div className="feature-item">
                          <div className="feature-icon">
                            <i className="fas fa-shield-alt"></i>
                          </div>
                          <div className="feature-content">
                            <h6>Secure Transactions</h6>
                            <span>
                              Bank-level security with full transparency
                            </span>
                          </div>
                        </div>

                        <div className="feature-item">
                          <div className="feature-icon">
                            <i className="fas fa-headset"></i>
                          </div>
                          <div className="feature-content">
                            <h6>24/7 Support</h6>
                            <span>Dedicated customer support team</span>
                          </div>
                        </div>

                        <div className="feature-item">
                          <div className="feature-icon">
                            <i className="fas fa-money-bill-wave"></i>
                          </div>
                          <div className="feature-content">
                            <h6>Easy Withdrawals</h6>
                            <span>Instant withdrawal processing</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Plan Action */}
                    <div className="plan-action">
                      <Link
                        href="/auth/register"
                        className="btn btn-gradient-investor w-100 py-3 fw-bold"
                      >
                        <i className="fas fa-rocket me-2"></i>
                        Start Investing Now
                      </Link>
                      <div className="plan-note">
                        <small className="text-muted">
                          <i className="fas fa-info-circle me-1"></i>
                          No hidden fees • Instant activation
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Agent Plan */}
              <div className="col-lg-5 col-md-6">
                <div className="premium-plan-card agent-plan">
                  <div className="plan-card-glow glow-agent"></div>
                  <div className="plan-card-content">
                    {/* Plan Header */}
                    <div className="plan-header position-relative">
                      <div className="plan-icon-container">
                        <div className="plan-icon-bg bg-gradient-agent">
                          <div className="plan-icon-main">
                            <i className="fas fa-users"></i>
                          </div>
                        </div>
                        <div className="plan-badge agent-badge">
                          <span>PREMIUM</span>
                        </div>
                      </div>
                      <h3 className="plan-title">Elite Agent</h3>
                      <p className="plan-subtitle">
                        Earn from referrals + investments
                      </p>
                    </div>

                    {/* Plan Features */}
                    <div className="plan-features-container">
                      <div className="plan-highlight">
                        <div className="highlight-number">Dual</div>
                        <div className="highlight-text">Income Stream</div>
                        <div className="highlight-period">
                          Commission + Profits
                        </div>
                      </div>

                      <div className="features-list">
                        <div className="feature-item">
                          <div className="feature-icon">
                            <i className="fas fa-handshake"></i>
                          </div>
                          <div className="feature-content">
                            <h6>Referral Commission</h6>
                            <span>Earn from every successful referral</span>
                          </div>
                        </div>

                        <div className="feature-item">
                          <div className="feature-icon">
                            <i className="fas fa-calendar-check"></i>
                          </div>
                          <div className="feature-content">
                            <h6>Monthly Salary</h6>
                            <span>Regular salary payments from admin</span>
                          </div>
                        </div>

                        <div className="feature-item">
                          <div className="feature-icon">
                            <i className="fas fa-chart-bar"></i>
                          </div>
                          <div className="feature-content">
                            <h6>Investment Benefits</h6>
                            <span>Can also invest and earn profits</span>
                          </div>
                        </div>

                        <div className="feature-item">
                          <div className="feature-icon">
                            <i className="fas fa-analytics"></i>
                          </div>
                          <div className="feature-content">
                            <h6>Performance Tracking</h6>
                            <span>Advanced referral analytics dashboard</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Plan Action */}
                    <div className="plan-action">
                      <Link
                        href="/auth/register"
                        className="btn btn-gradient-agent w-100 py-3 fw-bold"
                      >
                        <i className="fas fa-crown me-2"></i>
                        Become Elite Agent
                      </Link>
                      <div className="plan-note">
                        <small className="text-muted">
                          <i className="fas fa-star me-1"></i>
                          Unlimited earning potential
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="row mt-5">
              <div className="col-lg-10 mx-auto">
                <div className="comparison-table-container">
                  <div className="comparison-table-header text-center mb-4">
                    <h4 className="fw-bold">Quick Comparison</h4>
                    <p className="text-muted">
                      See the differences at a glance
                    </p>
                  </div>

                  <div className="comparison-table">
                    <div className="comparison-row">
                      <div className="comparison-feature">Monthly Returns</div>
                      <div className="comparison-investor">
                        <i className="fas fa-check text-success"></i>
                        <span>10% Guaranteed</span>
                      </div>
                      <div className="comparison-agent">
                        <i className="fas fa-check text-success"></i>
                        <span>10% + Commission</span>
                      </div>
                    </div>

                    <div className="comparison-row">
                      <div className="comparison-feature">
                        Referral Earnings
                      </div>
                      <div className="comparison-investor">
                        <i className="fas fa-times text-muted"></i>
                        <span>Not Available</span>
                      </div>
                      <div className="comparison-agent">
                        <i className="fas fa-check text-success"></i>
                        <span>Unlimited</span>
                      </div>
                    </div>

                    <div className="comparison-row">
                      <div className="comparison-feature">Monthly Salary</div>
                      <div className="comparison-investor">
                        <i className="fas fa-times text-muted"></i>
                        <span>Not Available</span>
                      </div>
                      <div className="comparison-agent">
                        <i className="fas fa-check text-success"></i>
                        <span>From Admin</span>
                      </div>
                    </div>

                    <div className="comparison-row">
                      <div className="comparison-feature">Support Level</div>
                      <div className="comparison-investor">
                        <i className="fas fa-check text-success"></i>
                        <span>Standard 24/7</span>
                      </div>
                      <div className="comparison-agent">
                        <i className="fas fa-check text-success"></i>
                        <span>Priority Support</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="row mt-5">
              <div className="col-lg-8 mx-auto text-center">
                <div className="plans-final-cta">
                  <h4 className="mb-3">Still Have Questions?</h4>
                  <p className="text-muted mb-4">
                    Our team is here to help you choose the perfect investment
                    plan
                  </p>
                  <div className="cta-buttons">
                    <Link
                      href="/auth/register"
                      className="btn btn-outline-primary btn-lg px-4 py-3 me-3"
                    >
                      <i className="fas fa-comments me-2"></i>
                      Contact Support
                    </Link>
                    <Link
                      href="#testimonials"
                      className="btn btn-link text-primary"
                    >
                      Read Success Stories{" "}
                      <i className="fas fa-arrow-right ms-1"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section - Modern Design */}
        <section
          id="testimonials"
          className="modern-testimonials-section position-relative overflow-hidden"
        >
          <div className="container position-relative">
            {/* Section Header */}
            <div className="row">
              <div className="col-lg-10 mx-auto text-center mb-5">
                <div className="testimonials-badge mb-4">
                  <span className="badge bg-gradient-success text-white px-4 py-2 rounded-pill fs-6 fw-bold">
                    <i className="fas fa-quote-left me-2"></i>
                    Success Stories
                  </span>
                </div>
                <h2 className="display-2 fw-bold mb-4 testimonials-title">
                  What Our{" "}
                  <span className="text-gradient-success">Clients Say</span>
                </h2>
                <p className="lead text-white opacity-90 px-lg-5 testimonials-subtitle">
                  Discover how thousands of investors and agents have
                  transformed their financial future with TRX Gold
                </p>
              </div>
            </div>

            {/* Testimonials Grid */}
            <div className="row g-4 justify-content-center">
              {/* Testimonial 1 - Investor */}
              <div className="col-lg-4 col-md-6">
                <div className="modern-testimonial-card testimonial-investor">
                  <div className="testimonial-glow glow-testimonial-1"></div>
                  <div className="testimonial-content">
                    {/* Quote Icon */}
                    <div className="quote-icon-container mb-4">
                      <div className="quote-icon">
                        <i className="fas fa-quote-left"></i>
                      </div>
                    </div>

                    {/* Stars Rating */}
                    <div className="stars-rating mb-4">
                      <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                      <span className="rating-text">5.0 out of 5</span>
                    </div>

                    {/* Testimonial Text */}
                    <div className="testimonial-text mb-4">
                      <p className="testimonial-quote">
                        &ldquo;I&apos;ve been investing with TRX Gold for 8
                        months and received exactly 10% profit every month. The
                        platform is incredibly reliable and transparent. Best
                        investment decision I&apos;ve ever made!&rdquo;
                      </p>
                    </div>

                    {/* Author */}
                    <div className="testimonial-author">
                      <div className="author-info">
                        <div className="author-avatar">
                          <div className="avatar-circle bg-gradient-primary">
                            <i className="fas fa-user"></i>
                          </div>
                          <div className="verified-badge">
                            <i className="fas fa-check"></i>
                          </div>
                        </div>
                        <div className="author-details">
                          <h6 className="author-name">Sarah Johnson</h6>
                          <span className="author-role">Smart Investor</span>
                          <div className="author-stats">
                            <span className="stat-item">
                              <i className="fas fa-calendar-alt me-1"></i>8
                              months
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 - Agent */}
              <div className="col-lg-4 col-md-6">
                <div className="modern-testimonial-card testimonial-agent featured-testimonial">
                  <div className="testimonial-glow glow-testimonial-2"></div>
                  <div className="featured-badge">
                    <span>TOP PERFORMER</span>
                  </div>
                  <div className="testimonial-content">
                    {/* Quote Icon */}
                    <div className="quote-icon-container mb-4">
                      <div className="quote-icon featured">
                        <i className="fas fa-quote-left"></i>
                      </div>
                    </div>

                    {/* Stars Rating */}
                    <div className="stars-rating mb-4">
                      <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                      <span className="rating-text">5.0 out of 5</span>
                    </div>

                    {/* Testimonial Text */}
                    <div className="testimonial-text mb-4">
                      <p className="testimonial-quote">
                        &ldquo;As an Elite Agent, I earn amazing commissions
                        plus my own investment returns. Double income stream
                        that has completely changed my life. I&apos;ve referred
                        50+ investors!&rdquo;
                      </p>
                    </div>

                    {/* Author */}
                    <div className="testimonial-author">
                      <div className="author-info">
                        <div className="author-avatar">
                          <div className="avatar-circle bg-gradient-warning">
                            <i className="fas fa-crown"></i>
                          </div>
                          <div className="verified-badge">
                            <i className="fas fa-check"></i>
                          </div>
                        </div>
                        <div className="author-details">
                          <h6 className="author-name">Mike Chen</h6>
                          <span className="author-role">Elite Agent</span>
                          <div className="author-stats">
                            <span className="stat-item">
                              <i className="fas fa-users me-1"></i>
                              50+ referrals
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial 3 - Investor */}
              <div className="col-lg-4 col-md-6">
                <div className="modern-testimonial-card testimonial-investor">
                  <div className="testimonial-glow glow-testimonial-3"></div>
                  <div className="testimonial-content">
                    {/* Quote Icon */}
                    <div className="quote-icon-container mb-4">
                      <div className="quote-icon">
                        <i className="fas fa-quote-left"></i>
                      </div>
                    </div>

                    {/* Stars Rating */}
                    <div className="stars-rating mb-4">
                      <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                      <span className="rating-text">5.0 out of 5</span>
                    </div>

                    {/* Testimonial Text */}
                    <div className="testimonial-text mb-4">
                      <p className="testimonial-quote">
                        &ldquo;Transparent, reliable, and profitable. I&apos;ve
                        already doubled my initial investment and the support
                        team is absolutely fantastic. Highly recommended!&rdquo;
                      </p>
                    </div>

                    {/* Author */}
                    <div className="testimonial-author">
                      <div className="author-info">
                        <div className="author-avatar">
                          <div className="avatar-circle bg-gradient-success">
                            <i className="fas fa-user"></i>
                          </div>
                          <div className="verified-badge">
                            <i className="fas fa-check"></i>
                          </div>
                        </div>
                        <div className="author-details">
                          <h6 className="author-name">Emily Davis</h6>
                          <span className="author-role">Smart Investor</span>
                          <div className="author-stats">
                            <span className="stat-item">
                              <i className="fas fa-chart-line me-1"></i>
                              200% ROI
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Overall Stats */}
            <div className="row mt-5">
              <div className="col-lg-10 mx-auto">
                <div className="testimonials-stats-container">
                  <div className="row g-4 text-center">
                    <div className="col-lg-3 col-6">
                      <div className="stat-card">
                        <div className="stat-icon">
                          <i className="fas fa-star"></i>
                        </div>
                        <div className="stat-number">4.9</div>
                        <div className="stat-label">Average Rating</div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-6">
                      <div className="stat-card">
                        <div className="stat-icon">
                          <i className="fas fa-users"></i>
                        </div>
                        <div className="stat-number">10K+</div>
                        <div className="stat-label">Happy Clients</div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-6">
                      <div className="stat-card">
                        <div className="stat-icon">
                          <i className="fas fa-comments"></i>
                        </div>
                        <div className="stat-number">2.5K</div>
                        <div className="stat-label">Reviews</div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-6">
                      <div className="stat-card">
                        <div className="stat-icon">
                          <i className="fas fa-thumbs-up"></i>
                        </div>
                        <div className="stat-number">99%</div>
                        <div className="stat-label">Satisfaction</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="row mt-5">
              <div className="col-lg-8 mx-auto text-center">
                <div className="testimonials-cta">
                  <h4 className="text-white mb-3">
                    Join Our Success Community
                  </h4>
                  <p className="text-white opacity-80 mb-4">
                    Be part of thousands who are already building wealth with
                    TRX Gold
                  </p>
                  <div className="cta-buttons">
                    <Link
                      href="/auth/register"
                      className="btn btn-gradient-testimonial btn-lg px-5 py-3 me-3"
                    >
                      <i className="fas fa-rocket me-2"></i>
                      Start Your Success Story
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Modern Design */}
        <section
          id="cta"
          className="modern-cta-section position-relative overflow-hidden"
        >
          <div className="container position-relative">
            <div className="row">
              <div className="col-lg-10 mx-auto">
                <div className="modern-cta-container">
                  {/* CTA Header */}
                  <div className="cta-header text-center mb-5">
                    <div className="cta-badge mb-4">
                      <span className="badge bg-gradient-cta text-white px-4 py-2 rounded-pill fs-6 fw-bold">
                        <i className="fas fa-rocket me-2"></i>
                        Join Now
                      </span>
                    </div>
                    <h2 className="cta-title display-2 fw-bold mb-4">
                      Ready to Start Your{" "}
                      <span className="text-gradient-cta">
                        Investment Journey
                      </span>
                      ?
                    </h2>
                    <p className="cta-subtitle lead mb-0">
                      Join thousands of successful investors and agents earning
                      guaranteed profits with TRX Gold
                    </p>
                  </div>

                  {/* CTA Content */}
                  <div className="row g-4 align-items-center">
                    {/* Left Content */}
                    <div className="col-lg-7">
                      <div className="cta-content">
                        {/* Benefits List */}
                        <div className="cta-benefits">
                          <div className="benefit-item">
                            <div className="benefit-icon">
                              <i className="fas fa-check-circle"></i>
                            </div>
                            <div className="benefit-content">
                              <h6>Guaranteed 100% Returns</h6>
                              <span>
                                Double your investment in just 10 months
                              </span>
                            </div>
                          </div>

                          <div className="benefit-item">
                            <div className="benefit-icon">
                              <i className="fas fa-shield-alt"></i>
                            </div>
                            <div className="benefit-content">
                              <h6>Bank-Level Security</h6>
                              <span>Your investments are fully protected</span>
                            </div>
                          </div>

                          <div className="benefit-item">
                            <div className="benefit-icon">
                              <i className="fas fa-headset"></i>
                            </div>
                            <div className="benefit-content">
                              <h6>24/7 Expert Support</h6>
                              <span>Get help whenever you need it</span>
                            </div>
                          </div>

                          <div className="benefit-item">
                            <div className="benefit-icon">
                              <i className="fas fa-money-bill-wave"></i>
                            </div>
                            <div className="benefit-content">
                              <h6>Instant Withdrawals</h6>
                              <span>Access your profits anytime</span>
                            </div>
                          </div>
                        </div>

                        {/* Trust Indicators */}
                        <div className="trust-indicators mt-4">
                          <div className="trust-item">
                            <span className="trust-number">10K+</span>
                            <span className="trust-label">Happy Investors</span>
                          </div>
                          <div className="trust-item">
                            <span className="trust-number">$50M+</span>
                            <span className="trust-label">Total Invested</span>
                          </div>
                          <div className="trust-item">
                            <span className="trust-number">99.9%</span>
                            <span className="trust-label">Success Rate</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Content - CTA Actions */}
                    <div className="col-lg-5">
                      <div className="cta-actions">
                        <div className="cta-card">
                          <div className="cta-card-header">
                            <h4 className="mb-3">Start Today & Earn</h4>
                            <div className="earning-highlight">
                              <span className="earning-number">10%</span>
                              <span className="earning-period">Monthly</span>
                            </div>
                            <p className="text-muted mb-4">
                              Guaranteed returns on your investment
                            </p>
                          </div>

                          <div className="cta-buttons">
                            <Link
                              href="/auth/register"
                              className="btn btn-cta-primary w-100 mb-3"
                            >
                              <i className="fas fa-user-plus me-2"></i>
                              Create Account Now
                              <span className="btn-shine"></span>
                            </Link>

                            <div className="cta-divider">
                              <span>or</span>
                            </div>

                            <Link
                              href="/dashboard"
                              className="btn btn-cta-secondary w-100"
                            >
                              <i className="fas fa-sign-in-alt me-2"></i>
                              Already have account? Login
                            </Link>
                          </div>

                          <div className="cta-security mt-4">
                            <div className="security-badges">
                              <div className="security-badge">
                                <i className="fas fa-lock"></i>
                                <span>SSL Secured</span>
                              </div>
                              <div className="security-badge">
                                <i className="fas fa-shield-check"></i>
                                <span>Fully Licensed</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Urgency Element */}
                  <div className="row mt-5">
                    <div className="col-lg-8 mx-auto text-center">
                      <div className="urgency-banner">
                        <div className="urgency-icon">
                          <i className="fas fa-clock"></i>
                        </div>
                        <div className="urgency-content">
                          <h6>Limited Time Offer</h6>
                          <p className="mb-0">
                            Join today and get <strong>priority support</strong>{" "}
                            for your first 3 months
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer - Modern Design */}
        <footer className="modern-footer position-relative overflow-hidden">
          <div className="container position-relative">
            {/* Main Footer Content */}
            <div className="row g-5">
              {/* Brand Section */}
              <div className="col-lg-4 col-md-6">
                <div className="footer-brand-section">
                  <div className="footer-logo mb-4">
                    <img
                      src="/assets/images/logo/logo-main.png"
                      alt="TRX Gold"
                      height="45"
                      className="me-3"
                    />
                  </div>

                  <p className="footer-description mb-4">
                    Your trusted investment partner for guaranteed returns. Join
                    thousands of successful investors building wealth with our
                    proven system.
                  </p>

                  {/* Social Links */}
                  <div className="social-links">
                    <h6 className="social-title">Follow Us</h6>
                    <div className="social-icons">
                      <a href="#" className="social-link facebook">
                        <i className="fab fa-facebook-f"></i>
                      </a>
                      <a href="#" className="social-link twitter">
                        <i className="fab fa-twitter"></i>
                      </a>
                      <a href="#" className="social-link linkedin">
                        <i className="fab fa-linkedin-in"></i>
                      </a>
                      <a href="#" className="social-link instagram">
                        <i className="fab fa-instagram"></i>
                      </a>
                      <a href="#" className="social-link telegram">
                        <i className="fab fa-telegram-plane"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="col-lg-2 col-md-6">
                <div className="footer-links-section">
                  <h6 className="footer-title">Quick Links</h6>
                  <ul className="footer-links">
                    <li>
                      <Link href="/dashboard" className="footer-link">
                        <i className="fas fa-chevron-right me-2"></i>
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <Link href="/auth/register" className="footer-link">
                        <i className="fas fa-chevron-right me-2"></i>
                        Register
                      </Link>
                    </li>
                    <li>
                      <Link href="#investment-plans" className="footer-link">
                        <i className="fas fa-chevron-right me-2"></i>
                        Investment Plans
                      </Link>
                    </li>
                    <li>
                      <Link href="#how-it-works" className="footer-link">
                        <i className="fas fa-chevron-right me-2"></i>
                        How It Works
                      </Link>
                    </li>
                    <li>
                      <Link href="#testimonials" className="footer-link">
                        <i className="fas fa-chevron-right me-2"></i>
                        Success Stories
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Investment Info */}
              <div className="col-lg-3 col-md-6">
                <div className="footer-info-section">
                  <h6 className="footer-title">Investment Info</h6>
                  <div className="info-items">
                    <div className="info-item">
                      <div className="info-icon">
                        <i className="fas fa-percentage"></i>
                      </div>
                      <div className="info-content">
                        <span className="info-label">Monthly Returns</span>
                        <span className="info-value">10% Guaranteed</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <div className="info-icon">
                        <i className="fas fa-calendar-alt"></i>
                      </div>
                      <div className="info-content">
                        <span className="info-label">Investment Period</span>
                        <span className="info-value">10 Months</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <div className="info-icon">
                        <i className="fas fa-shield-alt"></i>
                      </div>
                      <div className="info-content">
                        <span className="info-label">Security</span>
                        <span className="info-value">100% Secure</span>
                      </div>
                    </div>

                    <div className="info-item">
                      <div className="info-icon">
                        <i className="fas fa-clock"></i>
                      </div>
                      <div className="info-content">
                        <span className="info-label">Support</span>
                        <span className="info-value">24/7 Available</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact & CTA */}
              <div className="col-lg-3 col-md-6">
                <div className="footer-cta-section">
                  <h6 className="footer-title">Start Investing</h6>
                  <p className="footer-cta-text mb-4">
                    Ready to double your investment? Join thousands of
                    successful investors today.
                  </p>

                  <div className="footer-cta-buttons">
                    <Link
                      href="/auth/register"
                      className="btn btn-footer-primary w-100 mb-3"
                    >
                      <i className="fas fa-rocket me-2"></i>
                      Get Started Now
                    </Link>

                    <Link
                      href="/dashboard"
                      className="btn btn-footer-secondary w-100"
                    >
                      <i className="fas fa-sign-in-alt me-2"></i>
                      Login to Dashboard
                    </Link>
                  </div>

                  {/* Contact Info */}
                  <div className="contact-info mt-4">
                    <div className="contact-item">
                      <i className="fas fa-envelope me-2"></i>
                      <span>support@trxgold.com</span>
                    </div>
                    <div className="contact-item">
                      <i className="fas fa-phone me-2"></i>
                      <span>+1 (555) 123-4567</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Bar */}
            <div className="footer-stats-bar">
              <div className="row g-4 text-center">
                <div className="col-lg-3 col-6">
                  <div className="stat-item">
                    <div className="stat-number">10K+</div>
                    <div className="stat-label">Active Investors</div>
                  </div>
                </div>
                <div className="col-lg-3 col-6">
                  <div className="stat-item">
                    <div className="stat-number">$50M+</div>
                    <div className="stat-label">Total Invested</div>
                  </div>
                </div>
                <div className="col-lg-3 col-6">
                  <div className="stat-item">
                    <div className="stat-number">99.9%</div>
                    <div className="stat-label">Success Rate</div>
                  </div>
                </div>
                <div className="col-lg-3 col-6">
                  <div className="stat-item">
                    <div className="stat-number">24/7</div>
                    <div className="stat-label">Support</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="footer-bottom">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="copyright">
                    <p className="mb-0">
                      © 2024 <strong>TRX Gold</strong>. All rights reserved.
                      <span className="ms-2">Built with ❤️ for investors</span>
                    </p>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="footer-legal">
                    <Link href="#" className="legal-link">
                      Privacy Policy
                    </Link>
                    <Link href="#" className="legal-link">
                      Terms of Service
                    </Link>
                    <Link href="#" className="legal-link">
                      Risk Disclosure
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Background Elements */}
          <div className="footer-bg-elements">
            <div className="footer-glow footer-glow-1"></div>
            <div className="footer-glow footer-glow-2"></div>
          </div>
        </footer>
      </div>
    </MetaData>
  );
};

export default HomePage;
