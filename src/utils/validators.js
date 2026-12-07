export const COURSES = [
  "Computer Science",
  "Electronics",
  "Mechanical",
  "Civil",
  "Business",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_PATTERN = /^[A-Za-z ]+$/;

export function validateStudent(values) {
  const errors = {};

  const name = (values.name || "").trim();
  if (!name) {
    errors.name = "Name is required";
  } else if (name.length < 2) {
    errors.name = "Name must be at least 2 characters";
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = "Name may only contain letters and spaces";
  }

  const email = (values.email || "").trim();
  if (!email) {
    errors.email = "Email is required";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address";
  }

  const phone = (values.phone || "").trim();
  if (!phone) {
    errors.phone = "Phone is required";
  } else if (!/^\d{10}$/.test(phone)) {
    errors.phone = "Phone must be exactly 10 digits";
  }

  const course = (values.course || "").trim();
  if (!course) {
    errors.course = "Course is required";
  } else if (!COURSES.includes(course)) {
    errors.course = "Select a valid course";
  }

  const year = values.year;
  const yearNumber = Number(year);
  if (year === "" || year === null || year === undefined) {
    errors.year = "Year is required";
  } else if (!Number.isInteger(yearNumber) || yearNumber < 1 || yearNumber > 4) {
    errors.year = "Year must be a whole number between 1 and 4";
  }

  return errors;
}
