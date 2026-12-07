import { useEffect, useRef, useState } from "react";
import { COURSES, validateStudent } from "../utils/validators.js";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  course: "",
  year: "",
};

export default function StudentForm({ editingStudent, onAdd, onUpdate, onCancel }) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const sectionRef = useRef(null);

  useEffect(() => {
    if (editingStudent) {
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      sectionRef.current?.querySelector("#name")?.focus({ preventScroll: true });
      setValues({
        name: editingStudent.name || "",
        email: editingStudent.email || "",
        phone: editingStudent.phone || "",
        course: editingStudent.course || "",
        year: String(editingStudent.year || ""),
      });
    } else {
      setValues(EMPTY_FORM);
    }
    setErrors({});
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateStudent(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const student = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      course: values.course,
      year: Number(values.year),
    };

    if (editingStudent) {
      onUpdate({ ...student, id: editingStudent.id });
    } else {
      onAdd(student);
      setValues(EMPTY_FORM);
    }

    setErrors({});
  }

  return (
    <section
      ref={sectionRef}
      key={editingStudent ? editingStudent.id : "new"}
      id="add-student"
      className={editingStudent ? "form-card is-editing" : "form-card"}
    >
      <div className="form-heading">
        <div>
          <span className="eyebrow">
            {editingStudent ? "Editing record" : "New record"}
          </span>
          <h2>{editingStudent ? "Edit Student" : "Add Student"}</h2>
        </div>
        {editingStudent && <span className="status-pill">Editing</span>}
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              placeholder="Full name"
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder="name@example.com"
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={handleChange}
              placeholder="10-digit phone number"
            />
            {errors.phone && <span className="error">{errors.phone}</span>}
          </div>

          <div className="field">
            <label htmlFor="course">Course</label>
            <select
              id="course"
              name="course"
              value={values.course}
              onChange={handleChange}
            >
              <option value="">Select a course</option>
              {COURSES.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
            {errors.course && <span className="error">{errors.course}</span>}
          </div>

          <div className="field">
            <label htmlFor="year">Year</label>
            <select
              id="year"
              name="year"
              value={values.year}
              onChange={handleChange}
            >
              <option value="">Select year</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
            {errors.year && <span className="error">{errors.year}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingStudent ? "Update Student" : "Add Student"}
          </button>
          {editingStudent && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
