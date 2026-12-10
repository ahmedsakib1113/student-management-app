import type { Student, StudentFormErrors, StudentFormValues } from "@/types/student";

export const COURSES = [
  "Computer Science",
  "Information Technology",
  "Software Engineering",
  "Data Science",
  "Cybersecurity",
] as const;

export const MIN_AGE = 16;
export const MAX_AGE = 60;

const NAME_PATTERN = /^\p{L}[\p{L} .'-]*$/u;

export const STARTER_STUDENTS: Student[] = [
  { id: "1", name: "Ahmad", course: "Computer Science", age: 21 },
  { id: "2", name: "Siti", course: "Information Technology", age: 22 },
  { id: "3", name: "Daniel", course: "Software Engineering", age: 20 },
];

export function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function validateStudent(values: StudentFormValues): StudentFormErrors {
  const errors: StudentFormErrors = {};
  const name = values.name.trim();
  const ageText = values.age.trim();

  if (!name) {
    errors.name = "Name is required.";
  } else if (name.length < 2 || name.length > 50) {
    errors.name = "Name must be between 2 and 50 characters.";
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = "Name can only contain letters, spaces, hyphens, apostrophes and dots.";
  }

  if (!values.course) {
    errors.course = "Please select a course.";
  } else if (!COURSES.includes(values.course as (typeof COURSES)[number])) {
    errors.course = "Please select a valid course.";
  }

  if (!ageText) {
    errors.age = "Age is required.";
  } else if (!/^\d+$/.test(ageText)) {
    errors.age = "Age must be a whole number.";
  } else {
    const age = Number(ageText);
    if (age < MIN_AGE || age > MAX_AGE) {
      errors.age = `Age must be between ${MIN_AGE} and ${MAX_AGE}.`;
    }
  }

  return errors;
}

export function toStudent(values: StudentFormValues): Student {
  return {
    id: createId(),
    name: values.name.trim().replace(/\s+/g, " "),
    course: values.course,
    age: Number(values.age.trim()),
  };
}

export function filterStudents(students: Student[], search: string, course: string): Student[] {
  const query = search.trim().toLowerCase();

  return students.filter((student) => {
    const matchesName = student.name.toLowerCase().includes(query);
    const matchesCourse = course === "" || student.course === course;
    return matchesName && matchesCourse;
  });
}
