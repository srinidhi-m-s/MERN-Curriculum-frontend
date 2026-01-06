import type { Student } from "@/types/Student";
const API_URL = "http://localhost:4000/students";


export const fetchStudents = async (): Promise<Student[]> => {
  //sleep(800);
  const res = await fetch(API_URL);
  if (!res.ok) {
    throw new Error("Failed to fetch students");
  }
  return res.json();
};

export const addStudent = async (
  student: Omit<Student, "id">
): Promise<Student> => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });

  if (!res.ok) {
    throw new Error("Failed to add student");
  }

  return res.json();
};
export const deleteStudent = async (id: string): Promise<void> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  if (!res.ok) {
    throw new Error("Failed to delete student");
  }
};
export const updateStudent = async (
  id: string,
  student: Omit<Student, "id">
): Promise<Student> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  if (!res.ok) {
    throw new Error("Failed to update student");
  }

  return res.json();
};


