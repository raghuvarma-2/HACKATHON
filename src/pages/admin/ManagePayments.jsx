import {
  Search,
  CreditCard,
  CheckCircle,
  Clock,
  XCircle,
  IndianRupee,
  Eye,
  RotateCcw,
  MoreVertical
} from "lucide-react";

import { useState } from "react";

function ManagePayments() {

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [payments, setPayments] = useState([
    {
      id: "PAY-1001",
      student: "Ananya Rao",
      email: "ananya@example.com",
      course: "Java Programming",
      amount: 20000,
      method: "UPI",
      status: "SUCCESS",
      date: "26 Aug 2026",
      transaction: "TXN784521"
    },
    {
      id: "PAY-1002",
      student: "Rahul Kumar",
      email: "rahul@example.com",
      course: "Python Programming",
      amount: 18000,
      method: "Card",
      status: "SUCCESS",
      date: "26 Aug 2026",
      transaction: "TXN784522"
    },
    {
      id: "PAY-1003",
      student: "Sneha Patel",
      email: "sneha@example.com",
      course: "React Development",
      amount: 21000,
      method: "UPI",
      status: "PENDING",
      date: "25 Aug 2026",
      transaction: "TXN784523"
    },
    {
      id: "PAY-1004",
      student: "James Anderson",
      email: "james@example.com",
      course: "Cloud Computing",
      amount: 24000,
      method: "Net Banking",
      status: "FAILED",
      date: "25 Aug 2026",
      transaction: "TXN784524"
    },
    {
      id: "PAY-1005",
      student: "Priya Sharma",
      email: "priya@example.com",
      course: "Web Development",
      amount: 22000,
      method: "UPI",
      status: "SUCCESS",
      date: "24 Aug 2026",
      transaction: "TXN784525"
    },
    {
      id: "PAY-1006",
      student: "David Miller",
      email: "david@example.com",
      course: "Docker & Kubernetes",
      amount: 25000,
      method: "Card",
      status: "REFUNDED",
      date: "23 Aug 2026",
      transaction: "TXN784526"
    }
  ]);

  const filteredPayments = payments.filter((payment) => {

    const searchText = search.toLowerCase();

    const matchesSearch =
      payment.student.toLowerCase().includes(searchText) ||
      payment.email.toLowerCase().includes(searchText) ||
      payment.course.toLowerCase().includes(searchText) ||
      payment.id.toLowerCase().includes(searchText) ||
      payment.transaction.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "ALL" ||
      payment.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const successfulPayments = payments.filter(
    (payment) => payment.status === "SUCCESS"
  );

  const pendingPayments = payments.filter(
    (payment) => payment.status === "PENDING"
  );

  const failedPayments = payments.filter(
    (payment) => payment.status === "FAILED"
  );

  const refundedPayments = payments.filter(
    (payment) => payment.status === "REFUNDED"
  );

  const totalRevenue = successfulPayments.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  const pendingAmount = pendingPayments.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  const refundPayment = (id) => {

    const confirmRefund = window.confirm(
      "Are you sure you want to refund this payment?"
    );

    if (!confirmRefund) {
      return;
    }

    setPayments(
      payments.map((payment) => {

        if (payment.id !== id) {
          return payment;
        }

        return {
          ...payment,
          status: "REFUNDED"
        };
      })
    );
  };

  return (
    <main className="admin-manage-payments-page">

      {/* HEADER */}

      <section className="admin-payments-header">

        <div>

          <span className="page-label">
            PAYMENT ADMINISTRATION
          </span>

          <h1>
            Manage Payments
          </h1>

          <p>
            Monitor transactions, revenue and payment activity.
          </p>

        </div>

        <div className="admin-payment-header-icon">
          <CreditCard size={24} />
        </div>

      </section>


      {/* STATISTICS */}

      <section className="admin-payment-stats">

        <div className="admin-payment-stat-card">

          <div className="admin-payment-stat-icon blue">
            <CreditCard size={21} />
          </div>

          <div>
            <span>
              Total Transactions
            </span>

            <strong>
              {payments.length}
            </strong>
          </div>

        </div>


        <div className="admin-payment-stat-card">

          <div className="admin-payment-stat-icon green">
            <CheckCircle size={21} />
          </div>

          <div>
            <span>
              Successful
            </span>

            <strong>
              {successfulPayments.length}
            </strong>
          </div>

        </div>


        <div className="admin-payment-stat-card">

          <div className="admin-payment-stat-icon orange">
            <Clock size={21} />
          </div>

          <div>
            <span>
              Pending
            </span>

            <strong>
              {pendingPayments.length}
            </strong>
          </div>

        </div>


        <div className="admin-payment-stat-card">

          <div className="admin-payment-stat-icon red">
            <XCircle size={21} />
          </div>

          <div>
            <span>
              Failed
            </span>

            <strong>
              {failedPayments.length}
            </strong>
          </div>

        </div>


        <div className="admin-payment-stat-card">

          <div className="admin-payment-stat-icon purple">
            <RotateCcw size={21} />
          </div>

          <div>
            <span>
              Refunded
            </span>

            <strong>
              {refundedPayments.length}
            </strong>
          </div>

        </div>


        <div className="admin-payment-stat-card">

          <div className="admin-payment-stat-icon teal">
            <IndianRupee size={21} />
          </div>

          <div>
            <span>
              Revenue
            </span>

            <strong>
              ₹{totalRevenue.toLocaleString("en-IN")}
            </strong>
          </div>

        </div>

      </section>


      {/* REVENUE SUMMARY */}

      <section className="admin-payment-summary">

        <div>

          <span>
            Successful Revenue
          </span>

          <strong>
            ₹{totalRevenue.toLocaleString("en-IN")}
          </strong>

        </div>

        <div>

          <span>
            Pending Amount
          </span>

          <strong>
            ₹{pendingAmount.toLocaleString("en-IN")}
          </strong>

        </div>

        <div>

          <span>
            Success Rate
          </span>

          <strong>
            {payments.length
              ? Math.round(
                  (successfulPayments.length /
                    payments.length) *
                    100
                )
              : 0}
            %
          </strong>

        </div>

      </section>


      {/* SEARCH / FILTER */}

      <section className="admin-payment-tools">

        <div className="admin-payment-search">

          <Search size={18} />

          <input
            type="text"
            placeholder="Search student, course, payment ID..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

        </div>


        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value)
          }
        >

          <option value="ALL">
            All Status
          </option>

          <option value="SUCCESS">
            Successful
          </option>

          <option value="PENDING">
            Pending
          </option>

          <option value="FAILED">
            Failed
          </option>

          <option value="REFUNDED">
            Refunded
          </option>

        </select>

      </section>


      {/* PAYMENTS TABLE */}

      <section className="admin-payments-panel">

        <div className="admin-payments-panel-header">

          <div>

            <h2>
              Payment Transactions
            </h2>

            <p>
              {filteredPayments.length} transactions found
            </p>

          </div>

        </div>


        <div className="admin-payments-table-wrapper">

          <table className="admin-payments-table">

            <thead>

              <tr>

                <th>
                  PAYMENT
                </th>

                <th>
                  STUDENT
                </th>

                <th>
                  COURSE
                </th>

                <th>
                  AMOUNT
                </th>

                <th>
                  METHOD
                </th>

                <th>
                  STATUS
                </th>

                <th>
                  DATE
                </th>

                <th>
                  ACTIONS
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredPayments.map(
                (payment) => (

                  <tr key={payment.id}>

                    {/* PAYMENT */}

                    <td>

                      <div className="admin-payment-id">

                        <div className="admin-payment-icon">
                          <CreditCard size={16} />
                        </div>

                        <div>

                          <strong>
                            {payment.id}
                          </strong>

                          <span>
                            {payment.transaction}
                          </span>

                        </div>

                      </div>

                    </td>


                    {/* STUDENT */}

                    <td>

                      <div className="admin-payment-student">

                        <strong>
                          {payment.student}
                        </strong>

                        <span>
                          {payment.email}
                        </span>

                      </div>

                    </td>


                    {/* COURSE */}

                    <td>

                      <span className="admin-payment-course">
                        {payment.course}
                      </span>

                    </td>


                    {/* AMOUNT */}

                    <td>

                      <strong className="admin-payment-amount">
                        ₹{payment.amount.toLocaleString("en-IN")}
                      </strong>

                    </td>


                    {/* METHOD */}

                    <td>

                      <span className="admin-payment-method">
                        {payment.method}
                      </span>

                    </td>


                    {/* STATUS */}

                    <td>

                      <span
                        className={
                          payment.status === "SUCCESS"
                            ? "admin-payment-status success"
                            : payment.status === "PENDING"
                            ? "admin-payment-status pending"
                            : payment.status === "FAILED"
                            ? "admin-payment-status failed"
                            : "admin-payment-status refunded"
                        }
                      >
                        {payment.status}
                      </span>

                    </td>


                    {/* DATE */}

                    <td>

                      <span className="admin-payment-date">
                        {payment.date}
                      </span>

                    </td>


                    {/* ACTIONS */}

                    <td>

                      <div className="admin-payment-actions">

                        <button
                          className="admin-payment-action view"
                          title="View Payment"
                          onClick={() =>
                            alert(
                              `Payment ${payment.id}\nTransaction: ${payment.transaction}\nStudent: ${payment.student}\nAmount: ₹${payment.amount}`
                            )
                          }
                        >
                          <Eye size={15} />
                        </button>


                        {payment.status === "SUCCESS" && (

                          <button
                            className="admin-payment-action refund"
                            title="Refund Payment"
                            onClick={() =>
                              refundPayment(payment.id)
                            }
                          >
                            <RotateCcw size={15} />
                          </button>

                        )}


                        <button
                          className="admin-payment-action more"
                          title="More Options"
                          onClick={() =>
                            alert(
                              "More payment options will be connected to the backend later."
                            )
                          }
                        >
                          <MoreVertical size={15} />
                        </button>

                      </div>

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>


          {filteredPayments.length === 0 && (

            <div className="admin-payments-empty">

              <CreditCard size={42} />

              <h3>
                No payments found
              </h3>

              <p>
                Try changing your search or filter.
              </p>

            </div>

          )}

        </div>

      </section>


      {/* NOTICE */}

      <section className="admin-payment-notice">

        <CreditCard size={21} />

        <div>

          <strong>
            Payment Administration
          </strong>

          <p>
            Payment data is currently displayed locally
            for frontend testing. Real transactions,
            payment verification and refunds will be
            connected to the backend later.
          </p>

        </div>

      </section>

    </main>
  );
}

export default ManagePayments;