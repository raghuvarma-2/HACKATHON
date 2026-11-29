import API_URL from "./api";

export async function makePayment(
  payment,
  token
) {

  const response = await fetch(
    `${API_URL}/payments`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },

      body: JSON.stringify(payment)
    }
  );

  if (!response.ok) {
    throw new Error("Payment failed");
  }

  return response.json();
}

export async function getPayment(
  paymentId,
  token
) {

  const response = await fetch(
    `${API_URL}/payments/${paymentId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch payment"
    );
  }

  return response.json();
}