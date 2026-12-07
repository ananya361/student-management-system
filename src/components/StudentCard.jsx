import { courseKey } from "../utils/courseTheme.js";

export default function StudentCard({
  student,
  onEdit,
  onDelete,
  isEditing = false,
  index = 0,
}) {
  const initials = student.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  const handleDelete = () => {
    if (window.confirm(`Delete ${student.name}?`)) {
      onDelete(student.id);
    }
  };

  return (
    <div
      className={isEditing ? "student-card is-editing" : "student-card"}
      style={{ animationDelay: `${Math.min(index, 10) * 45}ms` }}
      role="row"
    >
      <div className="cell cell-student" role="cell">
        <span className="avatar" aria-hidden="true">
          {initials}
        </span>
        <div className="student-identity">
          <h3 className="student-name" title={student.name}>
            {student.name}
          </h3>
        </div>
      </div>

      <div className="cell cell-email" role="cell" data-label="Email">
        <span className="cell-text" title={student.email}>
          {student.email}
        </span>
      </div>

      <div className="cell cell-phone" role="cell" data-label="Phone">
        {student.phone}
      </div>

      <div className="cell cell-course" role="cell" data-label="Course">
        <span className={`badge badge-${courseKey(student.course)}`}>
          {student.course}
        </span>
      </div>

      <div className="cell cell-year" role="cell" data-label="Year">
        <span className="year-tag" title={`Year ${student.year}`}>
          {student.year}
        </span>
      </div>

      <div className="cell cell-actions" role="cell">
        <button
          type="button"
          className="btn btn-small btn-edit"
          onClick={() => onEdit(student)}
        >
          <span className="btn-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </span>
          {isEditing ? "Editing" : "Edit"}
        </button>
        <button
          type="button"
          className="btn btn-small btn-delete"
          onClick={handleDelete}
        >
          <span className="btn-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6h18" />
              <path d="M8 6V4h8v2" />
              <path d="M19 6l-1 14H6L5 6" />
              <path d="M10 11v5" />
              <path d="M14 11v5" />
            </svg>
          </span>
          Delete
        </button>
      </div>
    </div>
  );
}
