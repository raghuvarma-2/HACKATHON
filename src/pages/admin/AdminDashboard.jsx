import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  CreditCard,
  DollarSign,
  GraduationCap,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users
} from "lucide-react";

import { Link } from "react-router-dom";

function AdminDashboard() {

  const recentUsers = [
    {
      id: 1,
      name: "Ananya Rao",
      email: "ananya@example.com",
      role: "STUDENT",
      status: "ACTIVE"
    },
    {
      id: 2,
      name: "Rahul Kumar",
      email: "rahul@example.com",
      role: "STUDENT",
      status: "ACTIVE"
    },
    {
      id: 3,
      name: "Dr. Sarah Wilson",
      email: "sarah@example.com",
      role: "INSTRUCTOR",
      status: "ACTIVE"
    },
    {
      id: 4,
      name: "Michael Brown",
      email: "michael@example.com",
      role: "INSTRUCTOR",
      status: "PENDING"
    }
  ];


  const recentPayments = [
    {
      id: 1,
      student: "Ananya Rao",
      course: "Java Programming",
      amount: 20000,
      status: "SUCCESS"
    },
    {
      id: 2,
      student: "Rahul Kumar",
      course: "Python Programming",
      amount: 18000,
      status: "SUCCESS"
    },
    {
      id: 3,
      student: "Sneha Patel",
      course: "Cloud Computing",
      amount: 22000,
      status: "SUCCESS"
    }
  ];


  return (
    <main className="admin-dashboard">

      {/* HEADER */}

      <section className="admin-welcome">

        <div>

          <span className="dashboard-label">
            ADMINISTRATION
          </span>

          <h1>
            Welcome back, Admin! 👋
          </h1>

          <p>
            Monitor and manage the AcademiaX platform
            from one central dashboard.
          </p>

        </div>


        <div className="admin-header-badge">

          <ShieldCheck size={18} />

          <span>
            System Administrator
          </span>

        </div>

      </section>


      {/* MAIN STATISTICS */}

      <section className="admin-stats">

        <div className="admin-stat-card">

          <div className="admin-stat-icon blue">
            <Users size={22} />
          </div>

          <div>

            <span>
              Total Users
            </span>

            <strong>
              1,248
            </strong>

            <small>
              +12.5% this month
            </small>

          </div>

        </div>


        <div className="admin-stat-card">

          <div className="admin-stat-icon green">
            <GraduationCap size={22} />
          </div>

          <div>

            <span>
              Students
            </span>

            <strong>
              1,120
            </strong>

            <small>
              +10.8% this month
            </small>

          </div>

        </div>


        <div className="admin-stat-card">

          <div className="admin-stat-icon purple">
            <UserCheck size={22} />
          </div>

          <div>

            <span>
              Instructors
            </span>

            <strong>
              128
            </strong>

            <small>
              +4 new this month
            </small>

          </div>

        </div>


        <div className="admin-stat-card">

          <div className="admin-stat-icon orange">
            <BookOpen size={22} />
          </div>

          <div>

            <span>
              Total Courses
            </span>

            <strong>
              86
            </strong>

            <small>
              79 active courses
            </small>

          </div>

        </div>

      </section>


      {/* REVENUE STATISTICS */}

      <section className="admin-revenue-grid">

        <div className="admin-revenue-card">

          <div className="admin-revenue-header">

            <div>

              <span>
                TOTAL REVENUE
              </span>

              <h2>
                ₹24.8L
              </h2>

            </div>

            <div className="admin-revenue-icon">
              <DollarSign size={23} />
            </div>

          </div>


          <div className="admin-revenue-growth">

            <TrendingUp size={15} />

            <strong>
              14.6%
            </strong>

            <span>
              compared to last month
            </span>

          </div>


          <div className="admin-revenue-bar">

            <div />

          </div>

          <p>
            Platform revenue performance
          </p>

        </div>


        <div className="admin-overview-card">

          <div className="admin-overview-heading">

            <div>

              <h2>
                Platform Overview
              </h2>

              <p>
                Current system status
              </p>

            </div>

            <CheckCircle size={20} />

          </div>


          <div className="platform-overview-list">

            <div>

              <span>
                Active Users
              </span>

              <strong>
                1,186
              </strong>

            </div>


            <div>

              <span>
                Active Courses
              </span>

              <strong>
                79
              </strong>

            </div>


            <div>

              <span>
                Pending Approvals
              </span>

              <strong className="pending-number">
                9
              </strong>

            </div>

          </div>

        </div>

      </section>


      {/* MAIN CONTENT */}

      <section className="admin-main-grid">

        {/* RECENT USERS */}

        <div className="admin-panel">

          <div className="admin-panel-heading">

            <div>

              <h2>
                Recent Users
              </h2>

              <p>
                Recently registered platform users
              </p>

            </div>

            <Link to="/admin/users">
              View All
              <ArrowRight size={15} />
            </Link>

          </div>


          <div className="admin-user-list">

            {recentUsers.map(
              (user) => (

                <div
                  className="admin-user-item"
                  key={user.id}
                >

                  <div className="admin-user-avatar">
                    {user.name.charAt(0)}
                  </div>


                  <div className="admin-user-info">

                    <strong>
                      {user.name}
                    </strong>

                    <span>
                      {user.email}
                    </span>

                  </div>


                  <span
                    className={
                      user.role === "INSTRUCTOR"
                        ? "admin-role instructor"
                        : "admin-role student"
                    }
                  >
                    {user.role}
                  </span>


                  <span
                    className={
                      user.status === "ACTIVE"
                        ? "admin-user-status active"
                        : "admin-user-status pending"
                    }
                  >
                    {user.status}
                  </span>

                </div>

              )
            )}

          </div>

        </div>


        {/* QUICK ACTIONS */}

        <div className="admin-panel">

          <div className="admin-panel-heading">

            <div>

              <h2>
                Quick Actions
              </h2>

              <p>
                Manage your platform
              </p>

            </div>

          </div>


          <div className="admin-quick-actions">

            <Link to="/admin/users">

              <div className="admin-quick-icon blue">
                <Users size={19} />
              </div>

              <span>
                Manage Users
              </span>

              <ArrowRight size={15} />

            </Link>


            <Link to="/admin/courses">

              <div className="admin-quick-icon purple">
                <BookOpen size={19} />
              </div>

              <span>
                Manage Courses
              </span>

              <ArrowRight size={15} />

            </Link>


            <Link to="/admin/payments">

              <div className="admin-quick-icon green">
                <CreditCard size={19} />
              </div>

              <span>
                Manage Payments
              </span>

              <ArrowRight size={15} />

            </Link>

          </div>

        </div>

      </section>


      {/* PAYMENTS */}

      <section className="admin-panel admin-payments-panel">

        <div className="admin-panel-heading">

          <div>

            <h2>
              Recent Payments
            </h2>

            <p>
              Latest successful transactions
            </p>

          </div>

          <Link to="/admin/payments">
            View All
            <ArrowRight size={15} />
          </Link>

        </div>


        <div className="admin-payment-list">

          {recentPayments.map(
            (payment) => (

              <div
                className="admin-payment-item"
                key={payment.id}
              >

                <div className="admin-payment-icon">
                  <CreditCard size={18} />
                </div>


                <div className="admin-payment-info">

                  <strong>
                    {payment.student}
                  </strong>

                  <span>
                    {payment.course}
                  </span>

                </div>


                <strong className="admin-payment-amount">
                  ₹
                  {payment.amount.toLocaleString(
                    "en-IN"
                  )}
                </strong>


                <span className="admin-payment-success">
                  {payment.status}
                </span>

              </div>

            )
          )}

        </div>

      </section>


      {/* ADMIN QUICK STATS */}

      <section className="admin-bottom-grid">

        <div className="admin-bottom-card">

          <div className="admin-bottom-icon">
            <Users size={21} />
          </div>

          <div>

            <span>
              User Growth
            </span>

            <strong>
              +12.5%
            </strong>

            <small>
              This month
            </small>

          </div>

        </div>


        <div className="admin-bottom-card">

          <div className="admin-bottom-icon">
            <BookOpen size={21} />
          </div>

          <div>

            <span>
              Course Growth
            </span>

            <strong>
              +8.2%
            </strong>

            <small>
              This month
            </small>

          </div>

        </div>


        <div className="admin-bottom-card">

          <div className="admin-bottom-icon">
            <CreditCard size={21} />
          </div>

          <div>

            <span>
              Payment Success
            </span>

            <strong>
              96.8%
            </strong>

            <small>
              Current rate
            </small>

          </div>

        </div>


        <div className="admin-bottom-card">

          <div className="admin-bottom-icon">
            <ShieldCheck size={21} />
          </div>

          <div>

            <span>
              System Status
            </span>

            <strong>
              Healthy
            </strong>

            <small>
              All services operational
            </small>

          </div>

        </div>

      </section>

    </main>
  );
}

export default AdminDashboard;