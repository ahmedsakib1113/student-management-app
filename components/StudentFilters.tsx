"use client";

import { COURSES } from "@/lib/students";

interface StudentFiltersProps {
  search: string;
  course: string;
  onSearchChange: (value: string) => void;
  onCourseChange: (value: string) => void;
  onClear: () => void;
}

export default function StudentFilters({
  search,
  course,
  onSearchChange,
  onCourseChange,
  onClear,
}: StudentFiltersProps) {
  const hasFilters = search !== "" || course !== "";

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label htmlFor="search" className="mb-1 block text-sm font-medium">
          Search by name
        </label>
        <input
          id="search"
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Type a name..."
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="sm:w-56">
        <label htmlFor="course-filter" className="mb-1 block text-sm font-medium">
          Filter by course
        </label>
        <select
          id="course-filter"
          value={course}
          onChange={(e) => onCourseChange(e.target.value)}
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All courses</option>
          {COURSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {hasFilters && (
        <button
          type="button"
          onClick={onClear}
          className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100"
        >
          Clear
        </button>
      )}
    </div>
  );
}
