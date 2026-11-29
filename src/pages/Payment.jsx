import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  CreditCard,
  GraduationCap,
  Lock,
  Smartphone,
  ShieldCheck
} from "lucide-react";

import {
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

import { useState } from "react";

function Payment() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [method, setMethod] = useState("CARD");

  const [paymentSuccess, setPaymentSuccess] =
    useState(false);

  const [cardNumber, setCardNumber] =
    useState("");

  const [cardName, setCardName] =
    useState("");

  const [expiry, setExpiry] =
    useState("");

  const [cvv, setCvv] =
    useState("");

  const [upiId, setUpiId] =
    useState("");

  const course = {
    id: Number(id),
    name: "Java Programming",
    instructor: "John Smith",
    fee: 20000
  };


  const handlePayment = (event) => {

    event.preventDefault();

    setPaymentSuccess(true);

  };


  if (paymentSuccess) {

    return (
      <main className="payment-page">

        <div className="payment-success">

          <div className="success-icon">
            <CheckCircle size={55} />
          </div>

          <span className="success-label">
            PAYMENT SUCCESSFUL
          </span>

          <h1>
            Enrollment Confirmed!
          </h1>

          <p>
            Your payment was successful and you
            have been enrolled in the course.
          </p>

          <div className="success-course">

            <GraduationCap size={22} />

            <div>

              <span>
                Course
              </span>

              <strong>
                {course.name}
              </strong>

            </div>

          </div>

          <div className="success-payment">

            <span>
              Amount Paid
            </span>

            <strong>
              ₹{course.fee.toLocaleString("en-IN")}
            </strong>

          </div>

          <div className="success-buttons">

            <Link
              to="/dashboard"
              className="payment-dashboard-button"
            >
              Go to Dashboard
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/courses"
              className="payment-courses-button"
            >
              Explore More Courses
            </Link>

          </div>

        </div>

      </main>
    );
  }


  return (
    <main className="payment-page">

      {/* HEADER */}

      <div className="payment-header">

        <Link
          to={`/enrollment/${course.id}`}
          className="back-courses"
        >
          <ArrowLeft size={17} />
          Back to Enrollment
        </Link>

        <span className="page-label">
          SECURE PAYMENT
        </span>

        <h1>
          Complete Your Payment
        </h1>

        <p>
          Securely complete your course enrollment.
        </p>

      </div>


      {/* PAYMENT LAYOUT */}

      <section className="payment-layout">

        {/* PAYMENT FORM */}

        <div className="payment-form-card">

          <div className="payment-form-heading">

            <div className="payment-heading-icon">
              <Lock size={21} />
            </div>

            <div>

              <h2>
                Payment Details
              </h2>

              <p>
                Choose your preferred payment method.
              </p>

            </div>

          </div>


          {/* PAYMENT METHODS */}

          <div className="payment-methods">

            <button
              type="button"
              className={
                method === "CARD"
                  ? "payment-method active"
                  : "payment-method"
              }
              onClick={() =>
                setMethod("CARD")
              }
            >

              <CreditCard size={21} />

              <div>

                <strong>
                  Card
                </strong>

                <span>
                  Credit / Debit Card
                </span>

              </div>

            </button>


            <button
              type="button"
              className={
                method === "UPI"
                  ? "payment-method active"
                  : "payment-method"
              }
              onClick={() =>
                setMethod("UPI")
              }
            >

              <Smartphone size={21} />

              <div>

                <strong>
                  UPI
                </strong>

                <span>
                  Google Pay / PhonePe / UPI
                </span>

              </div>

            </button>

          </div>


          {/* FORM */}

          <form
            className="payment-form"
            onSubmit={handlePayment}
          >

            {method === "CARD" ? (

              <>

                <label>
                  Card Number
                </label>

                <div className="payment-input">

                  <CreditCard size={18} />

                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={(event) =>
                      setCardNumber(
                        event.target.value
                      )
                    }
                    required
                  />

                </div>


                <label>
                  Cardholder Name
                </label>

                <input
                  className="payment-normal-input"
                  type="text"
                  placeholder="Enter cardholder name"
                  value={cardName}
                  onChange={(event) =>
                    setCardName(
                      event.target.value
                    )
                  }
                  required
                />


                <div className="payment-row">

                  <div>

                    <label>
                      Expiry Date
                    </label>

                    <input
                      className="payment-normal-input"
                      type="text"
                      placeholder="MM/YY"
                      value={expiry}
                      onChange={(event) =>
                        setExpiry(
                          event.target.value
                        )
                      }
                      required
                    />

                  </div>


                  <div>

                    <label>
                      CVV
                    </label>

                    <input
                      className="payment-normal-input"
                      type="password"
                      placeholder="***"
                      value={cvv}
                      onChange={(event) =>
                        setCvv(
                          event.target.value
                        )
                      }
                      required
                    />

                  </div>

                </div>

              </>

            ) : (

              <>

                <label>
                  UPI ID
                </label>

                <div className="payment-input">

                  <Smartphone size={18} />

                  <input
                    type="text"
                    placeholder="example@upi"
                    value={upiId}
                    onChange={(event) =>
                      setUpiId(
                        event.target.value
                      )
                    }
                    required
                  />

                </div>

                <div className="upi-info">

                  <Smartphone size={20} />

                  <div>

                    <strong>
                      Pay using UPI
                    </strong>

                    <p>
                      Enter your UPI ID and
                      continue securely.
                    </p>

                  </div>

                </div>

              </>

            )}


            <div className="secure-payment-notice">

              <ShieldCheck size={19} />

              <span>
                Your payment information is
                securely processed.
              </span>

            </div>


            <button
              type="submit"
              className="pay-now-button"
            >
              Pay ₹{course.fee.toLocaleString("en-IN")}
              <ArrowRight size={18} />
            </button>

          </form>

        </div>


        {/* ORDER SUMMARY */}

        <aside className="payment-summary">

          <div className="payment-summary-heading">

            <GraduationCap size={24} />

            <span>
              ORDER SUMMARY
            </span>

          </div>

          <h2>
            {course.name}
          </h2>

          <p>
            Instructor: {course.instructor}
          </p>


          <div className="summary-line">

            <span>
              Course Fee
            </span>

            <strong>
              ₹{course.fee.toLocaleString("en-IN")}
            </strong>

          </div>


          <div className="summary-line">

            <span>
              Enrollment Fee
            </span>

            <strong>
              ₹0
            </strong>

          </div>


          <div className="summary-total">

            <span>
              Total
            </span>

            <strong>
              ₹{course.fee.toLocaleString("en-IN")}
            </strong>

          </div>


          <div className="payment-security">

            <Lock size={17} />

            <div>

              <strong>
                Secure Payment
              </strong>

              <span>
                Your transaction is protected
                with secure payment processing.
              </span>

            </div>

          </div>

        </aside>

      </section>

    </main>
  );
}

export default Payment;