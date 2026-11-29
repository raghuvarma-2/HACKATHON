import API_URL from "./api";

export async function createEnrollment(
  enrollment,
  token
) {

  const response = await fetch(
    `${API_URL}/enrollments`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },

      body: JSON.stringify(enrollment)
    }
  );

  if (!response.ok) {
    throw new Error("Enrollment failed");
  }

  return response.json();
}

export async function getMyEnrollments(token) {

  const response = await fetch(
    `${API_URL}/enrollments/my`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch enrollments"
    );
  }

  return response.json();
}

export async function cancelEnrollment(
  id,
  token
) {

  const response = await fetch(
    `${API_URL}/enrollments/${id}`,
    {
      method: "DELETE",

      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to cancel enrollment"
    );
  }

  return response;
}