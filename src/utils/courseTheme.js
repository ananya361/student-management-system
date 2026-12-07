const COURSE_KEYS = {
  "Computer Science": "cs",
  Electronics: "ec",
  Mechanical: "me",
  Civil: "ci",
  Business: "bu",
};

export function courseKey(course) {
  return COURSE_KEYS[course] || "other";
}
