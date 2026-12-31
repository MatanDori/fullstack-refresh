// יצירת אוסף המחלקות
db.createCollection("departments");
// הוספת חמש מחלקות עם מזהים מוגדרים מראש
db.departments.insertMany([
  {
    _id: 1,
    name: "Development",
    location: "Tel Aviv"
  },
  {
    _id: 2,
    name: "QA",
    location: "Haifa"
  },
  {
    _id: 3,
    name: "Operations",
    location: "Jerusalem"
  },
  {
    _id: 4,
    name: "HR",
    location: "Tel Aviv"
  },
  {
    _id: 5,
    name: "Finance",
    location: "Haifa"
  }
]);
// הצגת כלל המחלקות
db.departments.find({});
// שיוך עובדים למחלקותיהם באמצעות מזהה המחלקה
db.employees.updateMany(
  { department: "Development" },
  { $set: { departmentId: 1 } }
);
db.employees.updateMany(
    { department: "QA" },
    { $set: { departmentId: 2 } }
);
db.employees.updateMany(
    { department: "Operations" },
    { $set: { departmentId: 3 } }
);
db.employees.updateMany(
    { department: "HR" },
    { $set: { departmentId: 4 } }
);
db.employees.updateMany(
    { department: "Finance" },
    { $set: { departmentId: 5 } }
);
// הצגת שמות העובדים, המחלקות ומזהי המחלקות
db.employees.find(
  {},
  { name: 1, department: 1, departmentId: 1, _id: 0 }
);