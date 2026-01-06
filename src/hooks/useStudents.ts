import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchStudents, addStudent, deleteStudent, updateStudent} from "../api/studentApi";
import type {Student} from "../types/Student";

export const useStudents = () => {
  const queryClient = useQueryClient();

  const studentsQuery = useQuery({
    queryKey: ["students"],
    queryFn: fetchStudents
  });

  const addStudentMutation = useMutation({
    mutationFn: addStudent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
    }
  });
  const deleteStudentMutation = useMutation({
    mutationFn: deleteStudent,

    // Optimistic UI: Optimistically update UI
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: ["students"] });

      const previousStudents = queryClient.getQueryData<Student[]>(["students"]);

      queryClient.setQueryData<Student[]>(["students"], (old) =>
        old?.filter((student) => student.id !== id)
      );

      return { previousStudents };
    },

    //Rollback on error
    onError: (_error, _id, context) => {
      if (context?.previousStudents) {
        queryClient.setQueryData(["students"], context.previousStudents);
      }
    },

    //Ensure sync with server
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
    }
  });
  const updateStudentMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Omit<Student, "id"> }) =>
      updateStudent(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
  });
 

  return {
    ...studentsQuery,
    addStudent: addStudentMutation.mutate,
    isAdding: addStudentMutation.isPending,
    deleteStudent: deleteStudentMutation.mutate,
    isDeleting: deleteStudentMutation.isPending,
    updateStudent:updateStudentMutation.mutate,
    isUpdating:updateStudentMutation.isPending
  };
};



