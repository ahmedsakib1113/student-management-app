import StudentManager from "@/components/StudentManager";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold sm:text-3xl">Student Management</h1>
        <p className="mt-1 text-sm text-slate-600">Add, search, filter and remove student records.</p>
      </header>
      <StudentManager />
    </main>
  );
}
