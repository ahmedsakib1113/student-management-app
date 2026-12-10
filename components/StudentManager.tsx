"use client";

import { useState } from "react";
import StudentFilters from "@/components/StudentFilters";
import StudentForm from "@/components/StudentForm";
import StudentList from "@/components/StudentList";
import { filterStudents, STARTER_STUDENTS } from "@/lib/students";
import type { Student } from "@/types/student";

export default function StudentManager() {
  const [students, setStudents] = useState<Student[]>(STARTER_STUDENTS);
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("");

  const visibleStudents = filterStudents(students, search, course);

  function addStudent(student: Student) {
    setStudents((current) => [...current, student]);
  }

  function deleteStudent(student: Student) {
    if (!window.confirm(`Delete ${student.name}?`)) return;
    setStudents((current) => current.filter((s) => s.id !== student.id));
  }

  function clearFilters() {
    setSearch("");
    setCourse("");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Add student</h2>
        <StudentForm onAdd={addStudent} />
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-baseline justify-between gap-2">
          <h2 className="text-lg font-semibold">Students</h2>
          <p className="text-sm text-slate-500" aria-live="polite">
            Showing {visibleStudents.length} of {students.length}
          </p>
        </div>

        <div className="mb-4">
          <StudentFilters
            search={search}
            course={course}
            onSearchChange={setSearch}
            onCourseChange={setCourse}
            onClear={clearFilters}
          />
        </div>

        <StudentList students={visibleStudents} onDelete={deleteStudent} />
      </section>
    </div>
  );
}
