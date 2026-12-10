export interface Student {
  id: string;
  name: string;
  course: string;
  age: number;
}

export interface StudentFormValues {
  name: string;
  course: string;
  age: string;
}

export type StudentFormErrors = Partial<Record<keyof StudentFormValues, string>>;
