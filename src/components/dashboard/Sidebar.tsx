'use client';

export default function Sidebar() {
  return (
    <div className="w-64 bg-[#111827] min-h-screen p-6 text-white">
      <h1 className="text-2xl font-bold text-indigo-400">
        AdaptLearn
      </h1>

      <div className="mt-10 space-y-4">
        <p>Dashboard</p>
        <p>Students</p>
        <p>Subjects</p>
        <p>Analytics</p>
      </div>
    </div>
  );
}