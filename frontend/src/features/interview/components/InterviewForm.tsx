
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import type { GenerateInterviewFormData } from "../../../types/interview.types";

const generateSchema = z.object({
  jobTitle: z.string().min(2, "Job title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
});

interface InterviewFormProps {
  onSubmit: (data: GenerateInterviewFormData) => void;
  loading: boolean;
}

export default function InterviewForm({ onSubmit, loading }: InterviewFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GenerateInterviewFormData>({
    resolver: zodResolver(generateSchema),
  });

  return (
    <form className="interview-form" onSubmit={handleSubmit(onSubmit)}>
      <Input
        id="jobTitle"
        type="text"
        label="Job Title / Role"
        placeholder="e.g. Senior Frontend Developer"
        error={errors.jobTitle?.message}
        {...register("jobTitle")}
      />

      <div className="form-group">
        <label className="form-label" htmlFor="description">
          Tech Stack & Requirements
        </label>
        <textarea
          id="description"
          className={`form-input form-textarea ${errors.description ? "error" : ""}`}
          placeholder="e.g. React, TypeScript, Redux, 5+ years experience..."
          rows={4}
          aria-invalid={!!errors.description}
          {...register("description")}
        />
        {errors.description && (
          <span className="form-error">{errors.description.message}</span>
        )}
      </div>

      <Button type="submit" fullWidth loading={loading}>
        {loading ? "Generating Questions..." : "Generate Interview"}
      </Button>
    </form>
  );
}
