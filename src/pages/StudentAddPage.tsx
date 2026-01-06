import { useNavigate } from "react-router-dom";
import { StudentForm } from "../components/students/StudentForm";
import { useStudents } from "../hooks/useStudents";
import type { Student } from "@/types/Student";

export const StudentAddPage = () => {
  const { addStudent, isAdding } = useStudents();
  const navigate = useNavigate();

  const handleSubmit = (data:Omit<Student,"id">) => {
    addStudent(data, {
      onSuccess: () => {
        navigate("/students");
      }
    });
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Add Student</h1>

      <StudentForm onSubmit={handleSubmit} isLoading={isAdding} />
    </div>
  );
};
