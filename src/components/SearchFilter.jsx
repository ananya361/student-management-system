export default function SearchFilter({
  search,
  onSearchChange,
  course,
  onCourseChange,
  courses,
}) {
  return (
    <div className="filter-bar" role="search">
      <label className="sr-only" htmlFor="student-search">
        Search students by name or email
      </label>
      <div className="search-field">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          id="student-search"
          type="search"
          placeholder="Search by name or email"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <label className="sr-only" htmlFor="course-filter">
        Filter by course
      </label>
      <div className="select-field">
        <select
          id="course-filter"
          value={course}
          onChange={(event) => onCourseChange(event.target.value)}
        >
          <option value="All">All courses</option>
          {courses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <svg
          className="select-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}
