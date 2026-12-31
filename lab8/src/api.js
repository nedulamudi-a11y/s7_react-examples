export async function getStudents() {
  const response = await fetch(
    "http://localhost:3000/students"
  );

  if (!response.ok) {
    throw new Error("Data not found");
  }

  return response.json();
}