import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Student } from "@/types/Student";
import {useNavigate} from "react-router-dom";
interface Props {
  student: Student;
  onDelete: (id: string) => void;
}

export const StudentCard = ({ student, onDelete }: Props) => {
  const navigate = useNavigate();
  return (
    <Card className="flex flex-col justify-between break-words">
      <CardHeader>
        <CardTitle className="text-lg">{student.name}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-2 text-sm">
        <p><strong>Email:</strong> {student.email}</p>
        <p><strong>Course:</strong> {student.course}</p>

        <div className="flex justify-end gap-2 pt-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => navigate(`/students/${student.id}/edit`)}
          >
            Edit
          </Button>

          <Button
            variant="destructive"
            size="sm"
            onClick={() => onDelete(student.id)}
          >
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
