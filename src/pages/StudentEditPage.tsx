import { useParams, useNavigate } from "react-router-dom";
import { StudentForm } from "../components/students/StudentForm";
import { useStudents } from "../hooks/useStudents";
import type {Student} from "@/types/Student";
export const StudentEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, updateStudent, isUpdating } = useStudents();

  const student = data?.find((s) => s.id ===id);

  if (!student) {
    return <p className="p-6">Student not found</p>;
  }

  const handleSubmit = (formData: Omit<Student,"id">) => {
    updateStudent(
      { id: student.id, data: formData },
      {
        onSuccess: () => {
          navigate("/students");
        },
      }
    );
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Student</h1>

      <StudentForm
        onSubmit={handleSubmit}
        isLoading={isUpdating}
        defaultValues={student}
      />
    </div>
  );
};
