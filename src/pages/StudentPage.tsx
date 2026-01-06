import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { StudentList } from "../components/students/StudentList";
import { useStudents } from "../hooks/useStudents";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // Import shadcn Input
import type { Student } from "../types/Student"; // Adjust path as needed

export const StudentPage = () => {
  const { data, isLoading, isError, deleteStudent } = useStudents();
  const [filter, setFilter] = useState("");

  // Filter students by name (case-insensitive)
  const filteredStudents = useMemo(() => {
    return data
      ? data.filter((student: Student) =>
          student.name.toLowerCase().includes(filter.toLowerCase())
        )
      : [];
  }, [data, filter]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Students</h1>

        <Link to="/students/add">
          <Button>Add Student</Button>
        </Link>
      </div>

      <div className="mb-4">
        <Input
          type="text"
          placeholder="Filter by name..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      {isLoading && <p>Loading students...</p>}
      {isError && <p className="text-red-500">Failed to load students</p>}
      {data && (
        <StudentList students={filteredStudents} onDelete={deleteStudent} />
      )}
    </div>
  );
};
