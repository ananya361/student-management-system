import { useMemo, useState } from "react";

const STORAGE_KEY = "sms_students";

const COURSES = [
  "Computer Science",
  "Electronics",
  "Mechanical",
  "Civil",
  "Business",
];

const SEED_STUDENTS = [
  {
    id: "seed-1",
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "9876543210",
    course: "Computer Science",
    year: 2,
  },
  {
    id: "seed-2",
    name: "Meera Iyer",
    email: "meera.iyer@example.com",
    phone: "9123456780",
    course: "Electronics",
    year: 3,
  },
  {
    id: "seed-3",
    name: "Rohan Verma",
    email: "rohan.verma@example.com",
    phone: "9988776655",
    course: "Mechanical",
    year: 1,
  },
  {
    id: "seed-4",
    name: "Sana Khan",
    email: "sana.khan@example.com",
    phone: "9001122334",
    course: "Business",
    year: 4,
  },
];

function loadStudents() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore unreadable storage and fall back to seed data.
  }
  return SEED_STUDENTS;
}

function saveStudents(students) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch {
    // Ignore storage failures (e.g. private mode or quota exceeded).
  }
}

export default function useStudents() {
  const [students, setStudents] = useState(loadStudents);
  const [editingStudent, setEditingStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");

  const updateStudents = (updater) => {
    setStudents((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      saveStudents(next);
      return next;
    });
  };

  const addStudent = (values) => {
    const student = { ...values, id: crypto.randomUUID() };
    updateStudents((prev) => [...prev, student]);
  };

  const updateStudent = (student) => {
    updateStudents((prev) =>
      prev.map((item) => (item.id === student.id ? student : item)),
    );
    setEditingStudent(null);
  };

  const deleteStudent = (id) => {
    updateStudents((prev) => prev.filter((item) => item.id !== id));
    setEditingStudent((current) =>
      current && current.id === id ? null : current,
    );
  };

  const startEdit = (student) => {
    setEditingStudent(student);
  };

  const cancelEdit = () => {
    setEditingStudent(null);
  };

  const filteredStudents = useMemo(() => {
    const term = search.trim().toLowerCase();
    return students.filter((student) => {
      const matchesSearch =
        term === "" ||
        student.name.toLowerCase().includes(term) ||
        student.email.toLowerCase().includes(term);
      const matchesCourse =
        courseFilter === "All" || student.course === courseFilter;
      return matchesSearch && matchesCourse;
    });
  }, [students, search, courseFilter]);

  return {
    students,
    filteredStudents,
    editingStudent,
    search,
    courseFilter,
    courses: COURSES,
    setSearch,
    setCourseFilter,
    addStudent,
    updateStudent,
    deleteStudent,
    startEdit,
    cancelEdit,
  };
}
