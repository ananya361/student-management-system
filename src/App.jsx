import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./components/Dashboard.jsx";
import StudentForm from "./components/StudentForm.jsx";
import SearchFilter from "./components/SearchFilter.jsx";
import StudentList from "./components/StudentList.jsx";
import useStudents from "./hooks/useStudents.js";

const THEME_KEY = "sms_theme";

function getInitialTheme() {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch {
    // Ignore unreadable storage and fall back to the system preference.
  }

  if (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }

  return "light";
}

export default function App() {
  const s = useStudents();
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage failures (e.g. private mode or quota exceeded).
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <div className="app">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="app-main">
        <div className="container">
          <Dashboard students={s.students} />
          <StudentForm
            editingStudent={s.editingStudent}
            onAdd={s.addStudent}
            onUpdate={s.updateStudent}
            onCancel={s.cancelEdit}
          />
          <SearchFilter
            search={s.search}
            onSearchChange={s.setSearch}
            course={s.courseFilter}
            onCourseChange={s.setCourseFilter}
            courses={s.courses}
          />
          <StudentList
            students={s.filteredStudents}
            onEdit={s.startEdit}
            onDelete={s.deleteStudent}
            editingId={s.editingStudent ? s.editingStudent.id : null}
          />
        </div>
      </main>
    </div>
  );
}
