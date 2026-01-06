import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

interface FormValues {
  name: string;
  email: string;
  course: string;
}

interface Props {
  onSubmit: (data: FormValues) => void;
  isLoading: boolean;
  defaultValues?: FormValues;
}

export const StudentForm = ({ onSubmit, isLoading, defaultValues }: Props) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    defaultValues,
    mode: "onBlur", 
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  const submitHandler = (data: FormValues) => {
    onSubmit(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="space-y-4 border p-6 rounded"
    >
      <div>
        <Input
          placeholder="Name"
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Name must be at least 2 characters",
            },
            maxLength: {
              value: 50,
              message: "Name must not exceed 50 characters",
            },
          })}
          className={`w-full border px-3 py-2 rounded ${
            errors.name ? "border-red-500" : ""
          }`}
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <Input
          placeholder="Email"
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
          className={`w-full border px-3 py-2 rounded ${
            errors.email ? "border-red-500" : ""
          }`}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <Input
          placeholder="Course"
          {...register("course", {
            required: "Course is required",
            minLength: {
              value: 2,
              message: "Course must be at least 2 characters",
            },
          })}
          className={`w-full border px-3 py-2 rounded ${
            errors.course ? "border-red-500" : ""
          }`}
        />
        {errors.course && (
          <p className="text-red-500 text-sm mt-1">{errors.course.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50 w-full"
      >
        {isLoading ? "Submitting..." : "Submit"}
      </Button>
    </form>
  );
};
