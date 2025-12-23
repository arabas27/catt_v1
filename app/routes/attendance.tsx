import { useEffect, useMemo, useState } from "react";

type AttendanceStatus = "present" | "absent" | "sick" | "leave" | "late";

type Student = {
  id: string;
  name: string;
  status: AttendanceStatus;
};

// Sample student list — replace or load from server later.
const SAMPLE_STUDENTS = [
  "Alice Johnson",
  "Bob Smith",
  "Carla Santos",
  "Daniel Wu",
  "Emma Brown",
];

const SUBJECTS = ["Math", "Science", "History", "English", "Art"];
const CLASSES = ["Class A", "Class B", "Class C"];
const ROOMS = ["Room 101", "Room 102", "Gym"];

const STORAGE_KEY = "attendance-data";

export function meta() {
  return [{ title: "Attendance" }];
}

export default function Attendance() {
  const [students, setStudents] = useState<Student[]>(() => {
    // SSR-safe initial load: only read localStorage in browser
    try {
      if (typeof window === "undefined") return [] as Student[];
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { students?: Student[] };
        if (parsed?.students) return parsed.students as Student[];
      }
    } catch (e) {
      // ignore parse errors
    }
    // initialize from sample list
    return SAMPLE_STUDENTS.map((name, i) => ({
      id: String(i + 1),
      name,
      status: "absent",
    }));
  });

  const [subject, setSubject] = useState<string>(() => {
    try {
      if (typeof window === "undefined") return SUBJECTS[0];
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { meta?: { subject?: string } };
        return parsed?.meta?.subject ?? SUBJECTS[0];
      }
    } catch (e) {}
    return SUBJECTS[0];
  });

  const [className, setClassName] = useState<string>(() => {
    try {
      if (typeof window === "undefined") return CLASSES[0];
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { meta?: { className?: string } };
        return parsed?.meta?.className ?? CLASSES[0];
      }
    } catch (e) {}
    return CLASSES[0];
  });

  const [room, setRoom] = useState<string>(() => {
    try {
      if (typeof window === "undefined") return ROOMS[0];
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { meta?: { room?: string } };
        return parsed?.meta?.room ?? ROOMS[0];
      }
    } catch (e) {}
    return ROOMS[0];
  });

  useEffect(() => {
    // persist to localStorage on change (browser only)
    if (typeof window === "undefined") return;
    const payload = { students, meta: { subject, className, room } };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [students, subject, className, room]);
  const counts = useMemo(() => {
    const summary: Record<AttendanceStatus, number> = {
      present: 0,
      absent: 0,
      sick: 0,
      leave: 0,
      late: 0,
    };
    for (const s of students) summary[s.status]++;
    return summary;
  }, [students]);

  const STATUS_ORDER: AttendanceStatus[] = [
    "present",
    "absent",
    "late",
    "sick",
    "leave",
  ];

  function setStatus(id: string, status: AttendanceStatus) {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
  }

  function clearAll() {
    setStudents((prev) => prev.map((s) => ({ ...s, status: "absent" })));
  }

  function exportCsv() {
    const header = ["subject", "class", "room", "id", "name", "status"];
    const rows = students.map((s) => [
      subject,
      className,
      room,
      s.id,
      s.name,
      s.status,
    ]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safe = `${subject.replace(/[^a-z0-9_-]/gi, "_")}_${className.replace(/[^a-z0-9_-]/gi, "_")}_${room.replace(/[^a-z0-9_-]/gi, "_")}`;
    a.download = `attendance_${safe}_${new Date().toISOString()}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function statusBadge(status: AttendanceStatus) {
    switch (status) {
      case "present":
        return { label: "Present", classes: "bg-emerald-600 text-white" };
      case "late":
        return { label: "Late", classes: "bg-yellow-500 text-white" };
      case "sick":
        return { label: "Sick", classes: "bg-rose-500 text-white" };
      case "leave":
        return { label: "Leave", classes: "bg-indigo-600 text-white" };
      default:
        return { label: "Absent", classes: "bg-slate-200 text-slate-700" };
    }
  }

  function liClasses(status: AttendanceStatus) {
    switch (status) {
      case "present":
        return "bg-emerald-50 border border-emerald-200";
      case "late":
        return "bg-yellow-50 border border-yellow-200";
      case "sick":
        return "bg-rose-50 border border-rose-200";
      case "leave":
        return "bg-indigo-50 border border-indigo-200";
      default:
        return "bg-white border border-slate-200";
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 bg-white/90 backdrop-blur z-10 border-b">
        <div className="max-w-xl mx-auto p-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold">Class Attendance</h1>
          <div className="text-sm text-slate-600">
            Present: {counts.present}
          </div>
        </div>
      </header>

      <section className="max-w-xl mx-auto p-4">
        <div className="mb-4 grid gap-3">
          <div className="grid grid-cols-3 gap-2">
            <label className="text-xs text-slate-600">
              <div className="mb-1">Subject</div>
              <select
                className="w-full border rounded px-2 py-1"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs text-slate-600">
              <div className="mb-1">Class</div>
              <select
                className="w-full border rounded px-2 py-1"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
              >
                {CLASSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs text-slate-600">
              <div className="mb-1">Room</div>
              <select
                className="w-full border rounded px-2 py-1"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
              >
                {ROOMS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="text-sm text-slate-600">
            Select a status for each student using the buttons. Data is saved
            locally.
          </p>
        </div>

        <ul className="grid gap-2">
          {students.map((s) => (
            <li
              key={s.id}
              className={`p-3 rounded-lg shadow-sm flex flex-col gap-3 transition-colors ${liClasses(s.status)}`}
            >
              <div>
                <div className="font-medium">{s.name}</div>
                <div className="text-xs text-slate-500">ID: {s.id}</div>
              </div>

              <div className="flex gap-2 flex-wrap">
                {STATUS_ORDER.map((st) => {
                  const active = s.status === st;
                  const badge = statusBadge(st);
                  return (
                    <button
                      key={st}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setStatus(s.id, st)}
                      className={`text-xs px-3 py-1 rounded-full font-medium border transition-colors ${
                        active
                          ? badge.classes
                          : "bg-white text-slate-700 border-slate-200"
                      }`}
                    >
                      {badge.label}
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-3">
          <button
            className="flex-1 bg-white border rounded-lg py-2 shadow-sm text-sm"
            onClick={clearAll}
            type="button"
          >
            Clear all
          </button>

          <button
            className="flex-1 bg-emerald-600 text-white rounded-lg py-2 shadow-sm text-sm"
            onClick={exportCsv}
            type="button"
          >
            Export CSV
          </button>
        </div>
      </section>
    </main>
  );
}
