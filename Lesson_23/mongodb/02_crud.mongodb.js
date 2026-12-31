//תחביר כללי
db.collectionName.insertOne({
  field: value
});

db.employees.insertMany([
  { /* First employee */ },
  { /* Second employee */ }
]);

// הוספת עובד ראשון למסד הנתונים
db.employees.insertOne({
  name: "Daniel Cohen",
  role: "Developer",
  department: "Development",
  salary: 18000,
  isActive: true,
  hireDate: ISODate("2022-01-15"),
  skills: ["React", "TypeScript", "Node.js"]
});

// שליפת כלל העובדים
db.employees.find({});

db.employees.insertMany([
  {
    name: "Alex Smith",
    role: "Analyst",
    department: "Operations",
    salary: 12000,
    isActive: false,
    hireDate: ISODate("2021-09-01"),
    skills: ["SQL", "Excel"]
 },
 { 
    name: "David Green",
    role: "Team Lead",
    department: "Development",
    salary: 25000,
    isActive: true,
    hireDate: ISODate("2020-06-20"),
    skills: ["React", "Node.js"]
 },
 {
    name: "Dana Levi",
    role: "QA Engineer",
    department: "QA",
    salary: 14000,
    isActive: true,
    hireDate: ISODate("2023-03-10"),
    skills: ["SQL", "Testing"]
 }
]);

db.employees.countDocuments({});

// שליפת כל העובדים הפעילים
db.employees.find({ isActive: true });
// שליפת עובד לפי שמו
db.employees.findOne({ name: "Daniel Cohen" });
// שליפת עובדים פעילים במחלקת הפיתוח
db.employees.find({
  department: "Development",
  isActive: true
});
//חיפוש לפי מזהים
db.employees.findOne({
  _id: ObjectId("YOUR_OBJECT_ID")
});

db.employees.find({ isActive: false });
db.employees.find({department: "Development"});
db.employees.findOne({ role: "Team Lead",isActive: true});
db.employees.find({
  department: "QA",
  isActive: true
});

db.collectionName.updateOne(
  { /* Filter */ },
  { /* Update */ }
);

//eamxple
// עדכון משכורתו של Daniel Cohen
db.employees.updateOne(
  { name: "Daniel Cohen" },
  { $set: { salary: 20000 } }
);

// העלאת משכורת לכל עובדי מחלקת הפיתוח
db.employees.updateMany(
  { department: "Development" },
  { $inc: { salary: 1000 } }
);

db.employees.updateOne(
  { name: "Dana Levi" },
  { $set: { salary: 16000 } }
);

db.employees.updateOne(
  { name: "Alex Smith" },
  { $set: { isActive: true , role: "Senior Analyst" } }
);

db.employees.updateMany(
  { department: "Development" },
  { $inc: { salary: 2000 } }
);

db.employees.updateOne(
  { name: "Daniel Cohen" },
  { $addToSet: { skills: "Docker" } }
);


db.employees.deleteOne({
  name: "John Smith"
});

db.employees.deleteMany({
  isActive: false
});

// הוספת שני עובדים זמניים לתרגול מחיקה
db.employees.insertMany([
  {
    name: "Temporary Employee 1",
    department: "Training",
    isActive: false
  },
  {
    name: "Temporary Employee 2",
    department: "Training",
    isActive: false
  }
]);

// מחיקת העובד הזמני הראשון בלבד
db.employees.deleteOne({
  name: "Temporary Employee 1"
});

// מחיקת כל העובדים הנותרים במחלקת ההכשרה
db.employees.deleteMany({
  department: "Training"
});
//ספירת עובדים
db.employees.countDocuments({});

