"use client";

import { useState, type FormEvent } from "react";
import { COURSES, MAX_AGE, MIN_AGE, toStudent, validateStudent } from "@/lib/students";
import type { Student, StudentFormErrors, StudentFormValues } from "@/types/student";

const EMPTY_FORM: StudentFormValues = { name: "", course: "", age: "" };

interface StudentFormProps {
  onAdd: (student: Student) => void;
}

export default function StudentForm({ onAdd }: StudentFormProps) {
  const [values, setValues] = useState<StudentFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<StudentFormErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  function updateField(field: keyof StudentFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSuccessMessage("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateStudent(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const student = toStudent(values);
    onAdd(student);
    setValues(EMPTY_FORM);
    setErrors({});
    setSuccessMessage(`${student.name} was added.`);
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
      hasError ? "border-red-500" : "border-slate-300"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          type="text"
          value={values.name}
          onChange={(e) => updateField("name", e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClass(Boolean(errors.name))}
          placeholder="e.g. Nurul Aisyah"
        />
        {errors.name && (
          <p id="name-error" className="mt-1 text-sm text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="course" className="mb-1 block text-sm font-medium">
          Course
        </label>
        <select
          id="course"
          value={values.course}
          onChange={(e) => updateField("course", e.target.value)}
          aria-invalid={Boolean(errors.course)}
          aria-describedby={errors.course ? "course-error" : undefined}
          className={`${inputClass(Boolean(errors.course))} bg-white`}
        >
          <option value="">Select a course</option>
          {COURSES.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
        {errors.course && (
          <p id="course-error" className="mt-1 text-sm text-red-600">
            {errors.course}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="age" className="mb-1 block text-sm font-medium">
          Age
        </label>
        <input
          id="age"
          type="number"
          inputMode="numeric"
          min={MIN_AGE}
          max={MAX_AGE}
          value={values.age}
          onChange={(e) => updateField("age", e.target.value)}
          aria-invalid={Boolean(errors.age)}
          aria-describedby={errors.age ? "age-error" : undefined}
          className={inputClass(Boolean(errors.age))}
          placeholder={`${MIN_AGE}–${MAX_AGE}`}
        />
        {errors.age && (
          <p id="age-error" className="mt-1 text-sm text-red-600">
            {errors.age}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Add student
      </button>

      {successMessage && (
        <p role="status" className="text-sm text-green-700">
          {successMessage}
        </p>
      )}
    </form>
  );
}
