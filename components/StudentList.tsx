"use client";

import type { Student } from "@/types/student";

interface StudentListProps {
  students: Student[];
  onDelete: (student: Student) => void;
}

export default function StudentList({ students, onDelete }: StudentListProps) {
  if (students.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
        No students found.
      </p>
    );
  }

  return (
    <>
      <table className="hidden w-full text-left text-sm md:table">
        <thead className="border-b border-slate-200 text-slate-500">
          <tr>
            <th className="py-2 pr-4 font-medium">Name</th>
            <th className="py-2 pr-4 font-medium">Course</th>
            <th className="py-2 pr-4 font-medium">Age</th>
            <th className="py-2 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id} className="border-b border-slate-100 last:border-0">
              <td className="py-3 pr-4 font-medium">{student.name}</td>
              <td className="py-3 pr-4">{student.course}</td>
              <td className="py-3 pr-4">{student.age}</td>
              <td className="py-3 text-right">
                <DeleteButton student={student} onDelete={onDelete} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="space-y-3 md:hidden">
        {students.map((student) => (
          <li
            key={student.id}
            className="flex items-start justify-between gap-3 rounded-md border border-slate-200 p-4"
          >
            <div>
              <p className="font-medium">{student.name}</p>
              <p className="text-sm text-slate-600">{student.course}</p>
              <p className="text-sm text-slate-600">Age {student.age}</p>
            </div>
            <DeleteButton student={student} onDelete={onDelete} />
          </li>
        ))}
      </ul>
    </>
  );
}

function DeleteButton({ student, onDelete }: { student: Student; onDelete: (student: Student) => void }) {
  return (
    <button
      type="button"
      onClick={() => onDelete(student)}
      aria-label={`Delete ${student.name}`}
      className="rounded-md px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500"
    >
      Delete
    </button>
  );
}
