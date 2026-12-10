// WEEK 5 · DAY 2 — OBJECTS & OBJECT METHODS
// Student Records classwork

const log = (...values) => {
  console.log(...values);
  const output = document.querySelector("#output");
  if (output) {
    output.textContent += values.map(value =>
      typeof value === "string" ? value : JSON.stringify(value, null, 2)
    ).join(" ") + "\\n";
  }
};

const output = document.querySelector("#output");
if (output) output.textContent = "";

// ============================================================
// PART 1 — SINGLE OBJECT
// ============================================================

log("PART 1 — SINGLE OBJECT");

const profile = {
  name: "Belise Uwase",
  age: 21,
  city: "Kigali",
  skills: ["HTML", "CSS", "JavaScript", "React"],
  social: {
    github: "belise17",
    linkedin: "belise-uwase-4b044944",
  },
  introduce() {
    return `Hello, my name is ${this.name}. I live in ${this.city} and I am ${this.age} years old.`;
  },
};

log("Introduction:", profile.introduce());

// Add a phone property, update age, and delete LinkedIn.
profile.phone = "0780000000"; // Example phone number; replace with your own if needed.
profile.age = 22;
delete profile.social.linkedin;

log("Updated profile:", profile);

// Print every key and value.
log("Profile entries:");
for (const [key, value] of Object.entries(profile)) {
  log(`${key}:`, value);
}

// Read a property using a variable key.
const selectedField = "city";
log(`Value for ${selectedField}:`, profile[selectedField]);

// ============================================================
// PART 2 — ARRAY OF OBJECTS
// ============================================================

log("\\nPART 2 — ARRAY OF OBJECTS");

const cohort = [
  { id: 1, name: "Aline", scores: { html: 90, css: 85, js: 70 }, city: "Kigali" },
  { id: 2, name: "Eric", scores: { html: 70, css: 60, js: 88 }, city: "Huye" },
  { id: 3, name: "Grace", scores: { html: 95, css: 92, js: 94 }, city: "Kigali" },
  { id: 4, name: "Jean", scores: { html: 55, css: 65, js: 50 }, city: "Musanze" },
];

// 5. Calculate a student's average using Object.values.
function getAverage(student) {
  const scores = Object.values(student.scores);
  return scores.reduce((total, score) => total + score, 0) / scores.length;
}

log("Averages:");
cohort.forEach(student => log(`${student.name}: ${getAverage(student).toFixed(2)}`));

// 6. Add average to each student without mutating cohort.
const studentsWithAverage = cohort.map(student => ({
  ...student,
  average: getAverage(student),
}));
log("Students with average:", studentsWithAverage);
log("Original cohort remains unchanged:", cohort);

// 7. Find the top student.
const topStudent = studentsWithAverage.reduce((top, student) =>
  student.average > top.average ? student : top
);
log("Top student:", topStudent);

// 8. Group students by city.
const studentsByCity = cohort.reduce((groups, student) => {
  if (!groups[student.city]) groups[student.city] = [];
  groups[student.city].push(student);
  return groups;
}, {});
log("Students grouped by city:", studentsByCity);

// 9. Build an id-to-name lookup with Object.fromEntries.
const studentLookup = Object.fromEntries(
  cohort.map(student => [student.id, student.name])
);
log("Student lookup:", studentLookup);

// ============================================================
// PART 3 — REFERENCES
// ============================================================

log("\\nPART 3 — REFERENCES");

const originalStudent = cohort[0];

// 10. Demonstrate the reference behavior.
const referenceCopy = originalStudent;
referenceCopy.city = "Rubavu";
log("Reference copy changed:", referenceCopy.city);
log("Original also changed:", originalStudent.city);

// Restore the original city so later examples start from Kigali.
originalStudent.city = "Kigali";

// 11. Spread creates a shallow copy; nested scores are still shared.
const shallowCopy = { ...originalStudent };
shallowCopy.city = "Huye";
shallowCopy.scores.html = 99;
log("Shallow copy city:", shallowCopy.city);
log("Original city (not changed):", originalStudent.city);
log("Original HTML score (changed because scores is shared):", originalStudent.scores.html);

// Restore score for the remaining examples.
originalStudent.scores.html = 90;

// 12. structuredClone creates a deep copy.
const deepCopy = structuredClone(originalStudent);
deepCopy.city = "Musanze";
deepCopy.scores.html = 100;
log("Deep copy:", deepCopy);
log("Original remains unchanged:", originalStudent);

// 13. Return a new student with an updated score, without mutation.
function updateScore(student, subject, value) {
  return {
    ...student,
    scores: {
      ...student.scores,
      [subject]: value,
    },
  };
}

const updatedAline = updateScore(originalStudent, "js", 95);
log("Updated student:", updatedAline);
log("Original student unchanged:", originalStudent);

// ============================================================
// EXTRA PRACTICE — OBJECT UTILITIES
// ============================================================

log("\\nEXTRA PRACTICE — OBJECT UTILITIES");

const scores = { math: 80, english: 92, science: 75 };
log("Object.keys:", Object.keys(scores));
log("Object.values:", Object.values(scores));
log("Object.entries:", Object.entries(scores));

const bonusScores = Object.fromEntries(
  Object.entries(scores).map(([subject, score]) => [subject, score + 5])
);
log("Scores after adding 5 bonus points:", bonusScores);

const json = JSON.stringify(profile, null, 2);
log("Profile as JSON:", json);
const parsedProfile = JSON.parse(json);
log("JSON parsed back to object:", parsedProfile);

// A simple class example from the notes.
class Task {
  constructor(text) {
    this.id = Date.now();
    this.text = text;
    this.done = false;
  }

  toggle() {
    this.done = !this.done;
  }
}

const task = new Task("Read about JavaScript objects");
task.toggle();
log("Class example:", task);
