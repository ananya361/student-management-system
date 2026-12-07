import StudentCard from "./StudentCard.jsx";

export default function StudentList({
  students,
  onEdit,
  onDelete,
  editingId = null,
}) {
  return (
    <section id="students" className="students-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Directory</span>
          <h2>
            Students <span className="count-pill">{students.length}</span>
          </h2>
        </div>
      </div>

      {students.length === 0 ? (
        <p className="empty">No students found.</p>
      ) : (
        <div className="student-table" role="table" aria-label="Student directory">
          <div className="student-table-head" role="row">
            <span role="columnheader">Student</span>
            <span role="columnheader">Email</span>
            <span role="columnheader">Phone</span>
            <span role="columnheader">Course</span>
            <span role="columnheader">Year</span>
            <span className="col-actions" role="columnheader">
              Actions
            </span>
          </div>
          <div className="student-table-body" role="rowgroup">
            {students.map((student, index) => (
              <StudentCard
                key={student.id}
                student={student}
                onEdit={onEdit}
                onDelete={onDelete}
                isEditing={student.id === editingId}
                index={index}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
