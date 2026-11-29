import API_URL from "./api";

export async function getCourses() {

  const response = await fetch(
    `${API_URL}/courses`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch courses");
  }

  return response.json();
}

export async function getCourseById(id) {

  const response = await fetch(
    `${API_URL}/courses/${id}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch course");
  }

  return response.json();
}

export async function createCourse(
  course,
  token
) {

  const response = await fetch(
    `${API_URL}/courses`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },

      body: JSON.stringify(course)
    }
  );

  if (!response.ok) {
    throw new Error("Failed to create course");
  }

  return response.json();
}

export async function deleteCourse(
  id,
  token
) {

  const response = await fetch(
    `${API_URL}/courses/${id}`,
    {
      method: "DELETE",

      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (!response.ok) {
    throw new Error("Failed to delete course");
  }

  return response;
}