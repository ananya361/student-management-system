import { courseKey } from "../utils/courseTheme.js";

const COURSES = [
  "Computer Science",
  "Electronics",
  "Mechanical",
  "Civil",
  "Business",
];

export default function Dashboard({ students = [] }) {
  const totalStudents = students.length;

  const courseCounts = students.reduce((counts, student) => {
    if (student.course) {
      counts[student.course] = (counts[student.course] || 0) + 1;
    }
    return counts;
  }, {});

  const extraCourses = Object.keys(courseCounts).filter(
    (course) => !COURSES.includes(course)
  );
  const allCourses = [...COURSES, ...extraCourses];
  const coursesInUse = Object.keys(courseCounts);
  const activeLabel = coursesInUse.length === 1 ? "course" : "courses";

  return (
    <section className="dashboard" id="dashboard">
      <div className="dashboard-total">
        <span className="dashboard-total-label">Total Students</span>
        <strong className="dashboard-total-value">{totalStudents}</strong>
        <span className="dashboard-total-meta">
          <span className="dashboard-total-dot" aria-hidden="true" />
          {coursesInUse.length} active {activeLabel}
        </span>
      </div>

      <div className="dashboard-courses">
        {allCourses.map((course) => {
          const count = courseCounts[course] || 0;
          const share = totalStudents ? (count / totalStudents) * 100 : 0;

          return (
            <article
              className={`course-stat course-${courseKey(course)}`}
              key={course}
            >
              <span className="course-stat-name" title={course}>
                {course}
              </span>
              <div className="course-stat-meta">
                <strong className="course-stat-count">{count}</strong>
                <span className="course-stat-share">
                  {Math.round(share)}% of total
                </span>
              </div>
              <div className="course-stat-track" aria-hidden="true">
                <span
                  className="course-stat-fill"
                  style={{ width: `${share}%` }}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
