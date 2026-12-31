// שליפת עובדים שמשכורתם גבוהה מ-18000
db.employees.find({
  salary: { $gt: 18000 }
});
// שליפת עובדים שמשכורתם בין 15000 ל-22000 כולל
db.employees.find({
  salary: {
    $gte: 15000,
    $lte: 22000
  }
});
// שליפת עובדי מחלקות הפיתוח והתפעול
db.employees.find({
  department: { $in: ["Development", "Operations"] }
});
db.employees.find({
  $and: [
    { department: "Development" },
    { salary: { $gt: 20000 } }
  ]//works also without $and
});
// עובדים ממחלקת QA או עובדים שמשכורתם גבוהה מ-25000
db.employees.find({
  $or: [
    { department: "QA" },
    { salary: { $gt: 25000 } }
  ]
});

//תרגול
db.employees.find({
  salary: { $gte: 16000 }
});

db.employees.find({
  salary: {
    $gte: 15000,
    $lte: 25000
  }
});

db.employees.find({
  department: { $in: ["Development", "QA"] }
});

db.employees.find({
  department: { $nin: ["Operations"] }
});

db.employees.find({
  $or: [
    { salary: { $lt: 15000 } },
    { salary: { $gt: 25000 } }
  ]
});

db.employees.find(
  { /* Filter */ },
  { /* Projection */ }
);
// הצגת שמות העובדים ומשכורותיהם בלבד
db.employees.find(
  {},
  { name: 1, salary: 1, _id: 0 }
);
// מיון עובדים לפי משכורת בסדר יורד
db.employees.find({}).sort({ salary: -1 });
db.employees.find({}).sort({
  salary: -1,
  name: 1//סדר עולה
});
db.employees.find({})
  .sort({ salary: -1, _id: 1 })
  .skip(2)//דילוג על מספר תוצאות
  .limit(2);//הגבלת תוצאות

//תרגול
db.employees.find(
  {},
  { name: 1, salary: 1, _id: 0 }
);
db.employees.find(
  {isActive: true},
  { name: 1, role: 1, _id: 0 }
);
db.employees.find({}).sort({ salary: 1 });
db.employees.find({}).sort({ salary: -1, _id: 1 }).limit(2);
db.employees.find({}).sort({ salary: -1, _id: 1 }).skip(2).limit(2);