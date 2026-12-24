/* ============================================================
   Mirjagonj Model High School — users.js
   Hardcoded login users (TESTING ONLY — no database)
   ============================================================ */

const SCHOOL_USERS = [
  {
    id: "1001",
    password: "1234",
    name: "Rahim Islam",
    role: "Student",
    className: "Class 10",
    roll: "5",
    display: "Class 10, Roll 5"
  },
  {
    id: "1002",
    password: "1234",
    name: "Mim Akter",
    role: "Student",
    className: "Class 9",
    roll: "2",
    display: "Class 9, Roll 2"
  },
  {
    id: "2001",
    password: "admin123",
    name: "Kamal Sir",
    role: "Teacher",
    subject: "Bangla",
    display: "Teacher, Bangla"
  },
  {
    id: "9999",
    password: "admin999",
    name: "Head Admin",
    role: "Admin",
    display: "Administrator"
  }
];

/* Helper: find user by id + password. Returns user or null. */
function findSchoolUser(id, password) {
  for (var i = 0; i < SCHOOL_USERS.length; i++) {
    if (SCHOOL_USERS[i].id === id && SCHOOL_USERS[i].password === password) {
      return SCHOOL_USERS[i];
    }
  }
  return null;
}

/* Make available globally even if loaded as plain script */
if (typeof window !== "undefined") {
  window.SCHOOL_USERS = SCHOOL_USERS;
  window.findSchoolUser = findSchoolUser;
}
